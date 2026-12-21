import { createContext, useContext, useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { supabase } from './lib/supabase.js';
import InfoPanel from './components/InfoPanel.jsx';
import AccPanel from './components/AccPanel.jsx';
import AdminPage from './components/AdminPage.jsx';
import { translate, addTranslations } from './lib/i18n.js';
import { LS, wa, fmt, phoneOk, reduceMotion } from './lib/util.js';
import { P0, IPD, SMD, RDD } from './data/catalog.js';
import { R } from './lib/renders.js';
import { BUDGETS } from './components/Dyn.jsx';
import useEffects from './useEffects.js';
import * as X from './components/Sections.jsx';

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

const AM = {
  login: ['Вход в аккаунт', 'Рады видеть вас снова', 'Войти'],
  register: ['Создать аккаунт', 'Это займёт меньше минуты', 'Зарегистрироваться'],
  reset: ['Новый пароль', 'Придумайте новый пароль для входа', 'Сохранить пароль'],
  verify: ['Введите код', 'Мы отправили код на вашу почту', 'Подтвердить'],
};

const authErr = (e) => {
  const m = String((e && e.message) || '');
  if (/Invalid login/i.test(m)) return 'Неверный email или пароль';
  if (/already registered|already been registered/i.test(m)) return 'Этот email уже зарегистрирован — войдите';
  if (/Email not confirmed/i.test(m)) return 'Подтвердите email: откройте письмо от ELDIK.KG';
  if (/rate limit/i.test(m)) return 'Слишком много попыток, попробуйте через несколько минут';
  if (/not authorized/i.test(m)) return 'Сервис писем ещё не настроен. Свяжитесь с нами в WhatsApp.';
  if (/fetch|network/i.test(m) || !m) return 'Нет связи с сервером. Откройте сайт по его адресу в интернете.';
  return m;
};

export default function App() {
  /* ---------- state ---------- */
  const [lang, setLangS] = useState(() => LS.get('eldik-lang', 'ru'));
  const [theme, setThemeS] = useState(() => LS.get('eldik-theme', 'dark'));
  const [snowOn, setSnowOn] = useState(() => LS.get('eldik-snow', true));
  const [mega, setMega] = useState(false);
  const [mi, setMi] = useState(0);
  const [qInput, setQInput] = useState('');
  const [q, setQ] = useState('');
  const [filt, setFilt] = useState(null);
  const [tab, setTab] = useState('all');
  const [P, setP] = useState(P0);
  const [phones, setPhones] = useState({ ip: IPD, sm: SMD, rd: RDD });
  const [cart, setCart] = useState({});
  const [fav, setFav] = useState([]);
  const [brk, setBrk] = useState('ip');
  const [ipk, setIpk] = useState('all');
  const [bud, setBud] = useState(1);
  const [ov, setOv] = useState(null);
  const [view, setView] = useState('me');
  const [calc, setCalcS] = useState({ n: 4, q: 2600, d: 2, m: true });
  const [msg, setMsg] = useState('');
  const [subOk, setSubOk] = useState('');
  const [meOk, setMeOk] = useState('');
  const [user, setUser] = useState(() => LS.get('eldik-user', {}));
  const [userVer, setUserVer] = useState(0);
  const [orders, setOrders] = useState(() => LS.get('eldik-orders', []));
  const [sess, setSess] = useState(null);
  const [admin, setAdmin] = useState(() => location.hash === '#admin');
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthModeS] = useState('login');
  const [showPw, setShowPw] = useState(false);
  const [apMsg, setApMsg] = useState({ text: '', ok: false });
  const [pendingEmail, setPendingEmail] = useState('');
  const [slide, setSlide] = useState(0);
  const [db, setDb] = useState(false);

  const slidesRef = useRef(null);
  const prodsRef = useRef(null);
  const autoRef = useRef(0);
  const sessRef = useRef(null);
  sessRef.current = sess;
  const slideRef = useRef(0);
  slideRef.current = slide;

  const t = useCallback((s) => translate(s, lang), [lang]);

  /* ---------- helpers ---------- */
  const saveUser = (u) => { setUser(u); LS.set('eldik-user', u); setUserVer((v) => v + 1); };
  const lead = (type, text, extra = {}) => {
    supabase.from('leads').insert({ type, name: user.n || null, phone: user.p || null, payload: { text: (text || '').slice(0, 500), ...extra } }).then(() => {}, () => {});
  };
  const visible = () =>
    P.map((p, i) => [p, i]).filter(([p]) =>
      (!filt || p.c === filt) && (tab === 'all' || p.t === tab) && (!q || (p.n + ' ' + p.c + ' ' + translate(p.n, 'en') + ' ' + translate(p.n, 'ky')).toLowerCase().includes(q)));
  const phPrice = (txt) => { const m = String(txt || '').replace(/\s/g, '').match(/(\d+(?:[.,]\d+)?)/); if (!m) return 0; const v = parseFloat(m[1].replace(',', '.')); return Math.round(/миң|тыс/i.test(txt) ? v * 1000 : v); };
  const item = (k) => {
    if (P[k]) return P[k];
    if (String(k).startsWith('ph:')) {
      const n = String(k).slice(3);
      for (const b of Object.keys(phones)) { const m = (phones[b] || []).find((x) => x[0] === n); if (m) return { n: m[0], pr: phPrice(m[1]), a: m[0], img: m[7] || '', r: 'cube', ph: true, pt: m[1] }; }
    }
    return null;
  };
  const cartTotal = () => Object.keys(cart).reduce((s, k) => { const p = item(k); return s + (p ? p.pr * cart[k] : 0); }, 0);
  const calcRows = () => {
    const { n, q: qq, d, m } = calc;
    return [
      ['Камеры', n * qq],
      ['Видеорегистратор', n <= 4 ? 3900 : n <= 8 ? 6200 : n <= 16 ? 11500 : 19800],
      ['Жёсткие диски', Math.ceil((n * d) / 4) * 3200],
      ['Монтаж и настройка', m ? n * 1200 + 2500 : 0],
    ];
  };
  const scrollToId = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  /* ---------- theme / lang ---------- */
  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light');
    LS.set('eldik-theme', theme);
  }, [theme]);
  useEffect(() => { document.documentElement.lang = lang; LS.set('eldik-lang', lang); }, [lang]);

  /* ---------- Supabase: data + auth ---------- */
  useEffect(() => {
    (async () => {
      try {
        const [pr, ph] = await Promise.all([
          supabase.from('products').select('*').eq('active', true).order('sort'),
          supabase.from('phones').select('*').eq('active', true).order('brand').order('sort'),
        ]);
        if (pr.error || ph.error) throw pr.error || ph.error;
        if (pr.data?.length) {
          const tr = {};
          setP(pr.data.map((x) => {
            if (x.name_en || x.name_ky) tr[x.name_ru] = [x.name_ru, x.name_en || x.name_ru, x.name_ky || x.name_ru];
            return { n: x.name_ru, c: x.category, pr: x.price, old: x.old_price || 0, r: R[x.render] ? x.render : 'cube', s: x.in_stock ? 1 : 0, t: x.tag || '', a: x.sku, img: x.image_url || '', sub: x.sub || '' };
          }));
          addTranslations(tr);
        }
        if (ph.data?.length) {
          const M = { ip: [], sm: [], rd: [] };
          ph.data.forEach((x) => M[x.brand] && M[x.brand].push([x.model, x.price_text, x.spec || '', x.kind, x.color, x.cam, x.tag || '', x.image_url || '']));
          setPhones(M);
        }
        setDb(true);
      } catch { setDb(false); }
    })();
  }, []);

  const loadAccount = async (s) => {
    if (!s) return;
    const md = s.user.user_metadata || {};
    let u = { ...LS.get('eldik-user', {}), e: s.user.email };
    u.n = u.n || md.full_name || ''; u.p = u.p || md.phone || '';
    try {
      const { data } = await supabase.from('profiles').select('*').eq('id', s.user.id).maybeSingle();
      if (data) u = { ...u, n: data.full_name || u.n, p: data.phone || u.p, c: data.city || u.c, a: data.address || u.a };
    } catch { /* offline */ }
    saveUser(u);
    try {
      const { data } = await supabase.from('orders').select('created_at,total,items').order('created_at', { ascending: false }).limit(50);
      if (data?.length) setOrders(data.map((o) => ({ d: new Date(o.created_at).toLocaleDateString('ru-RU'), t: o.total, i: (o.items || []).map((x) => ({ n: x.name, q: x.qty })) })).reverse());
    } catch { /* offline */ }
  };

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((ev, s) => {
      setSess(s);
      if (ev === 'PASSWORD_RECOVERY') { setAuthOpen(true); setAuthModeS('reset'); }
      if (s && (ev === 'SIGNED_IN' || ev === 'INITIAL_SESSION')) setTimeout(() => loadAccount(s), 0);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  /* ---------- hash routing for the login page ---------- */
  useEffect(() => {
    const route = () => {
      const h = location.hash;
      setAdmin(h === '#admin');
      if (h === '#admin') { setAuthOpen(false); setOv(null); return; }
      if (h === '#login' || h === '#register') {
        if (sessRef.current) { history.replaceState(null, '', location.pathname); setAuthOpen(false); return; }
        setAuthOpen(true); setAuthModeS(h.slice(1)); setApMsg({ text: '', ok: false }); scrollTo(0, 0);
      } else if (h === '#account') { setAuthOpen(false); setOv('prof'); }
      else { if (h !== '#reset') setAuthOpen(false); setOv((o) => (o === 'prof' ? null : o)); }
    };
    route();
    addEventListener('hashchange', route);
    return () => removeEventListener('hashchange', route);
  }, []);
  useEffect(() => { document.body.style.overflow = authOpen || ov === 'prof' ? 'hidden' : ''; }, [authOpen, ov]);
  useEffect(() => { if (sess && sessionStorage.getItem('eldik-after') === 'admin') { sessionStorage.removeItem('eldik-after'); location.hash = 'admin'; } }, [sess]);

  /* ---------- hero slider ---------- */
  const showSlide = (i) => { const sl = slidesRef.current; if (!sl) return; const n = sl.children.length; const c = (i + n) % n; sl.scrollTo({ left: sl.clientWidth * c, behavior: 'smooth' }); };
  useEffect(() => {
    if (reduceMotion()) return;
    autoRef.current = setInterval(() => showSlide(slideRef.current + 1), 7000);
    return () => clearInterval(autoRef.current);
  }, []);
  useEffect(() => { const sl = slidesRef.current; if (sl) [...sl.children].forEach((x, i) => x.classList.toggle('on', i === slide)); }, [slide]);

  /* ---------- decorative effects ---------- */
  useEffects(admin);

  /* ---------- actions ---------- */
  const A = {
    t, fmt, visible, cartTotal, calcRows, item,
    calcTotal: () => Math.round(calcRows().reduce((s, r) => s + r[1], 0) / 100) * 100,
    set: (o) => { if ('showPw' in o) setShowPw(o.showPw); },
    setLang: setLangS,
    toggleTheme: (e) => {
      const next = theme === 'light' ? 'dark' : 'light';
      const btn = document.getElementById('themeBtn');
      if (!document.startViewTransition || reduceMotion() || !btn) { setThemeS(next); return; }
      const r = btn.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      const Rr = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      const vt = document.startViewTransition(() => { document.documentElement.classList.toggle('light', next === 'light'); setThemeS(next); });
      vt.ready.then(() => document.documentElement.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${Rr}px at ${x}px ${y}px)`] }, { duration: 650, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' }));
    },
    toggleSnow: () => setSnowOn((v) => { LS.set('eldik-snow', !v); return !v; }),
    toggleMega: (e) => { e.stopPropagation(); setMega((m) => !m); },
    setMi,
    go: (c) => { setFilt(c || null); setQ(''); setQInput(''); setMega(false); scrollToId('catalog'); },
    scrollTo: scrollToId,
    setQInput,
    search: (e) => { e.preventDefault(); setQ(qInput.trim().toLowerCase()); setFilt(null); scrollToId('catalog'); },
    searchFor: (v) => { setQInput(v); setQ(v.toLowerCase()); setFilt(null); scrollToId('catalog'); },
    resetFilters: () => { setQ(''); setQInput(''); setFilt(null); setTab('all'); },
    recTitle: () => t(q ? 'Результаты поиска' : filt || 'Рекомендации'),
    setTab,
    scrollProds: (d) => prodsRef.current?.scrollBy({ left: 262 * d, behavior: 'smooth' }),
    toggleFav: (i) => setFav((f) => (f.includes(i) ? f.filter((x) => x !== i) : [...f, i])),
    toggleCart: (i, e) => {
      const adding = !cart[i];
      setCart((c) => { const n = { ...c }; if (n[i]) delete n[i]; else n[i] = 1; return n; });
      if (adding && e && !reduceMotion()) flyToCart(e.currentTarget);
    },
    qty: (k, d) => setCart((c) => { const n = { ...c }; n[k] = (n[k] || 0) + d; if (n[k] < 1) delete n[k]; return n; }),
    open: (x) => setOv(x),
    prof: (v) => { setView(v); setOv('prof'); setMeOk(''); if (location.hash !== '#account') history.pushState(null, '', '#account'); scrollTo(0, 0); },
    closeOv: () => { setOv(null); if (location.hash === '#account') history.replaceState(null, '', location.pathname + location.search); },
    ovClick: (e) => { if (e.target === e.currentTarget) setOv(null); },
    order: () => {
      const ks = Object.keys(cart);
      if (!ks.length) { setMsg(t('Добавьте товары в корзину.')); return; }
      const tt = cartTotal();
      const its = ks.map((k) => [k, item(k)]).filter(([, p]) => p);
      const text = 'Здравствуйте! Хочу заказать:\n' + its.map(([k, p]) => `• ${p.n}${p.ph ? '' : ' (' + p.a + ')'} × ${cart[k]} = ${p.pr ? fmt(p.pr * cart[k]) : 'цена по запросу'}`).join('\n') + '\nИтого: ' + fmt(tt) +
        (user.n ? `\nИмя: ${user.n}, тел: ${user.p || ''}\nДоставка: ${user.c || ''}, ${user.a || ''}` : '');
      const row = { customer_name: user.n || null, phone: user.p || null, city: user.c || null, address: user.a || null, items: its.map(([k, p]) => ({ sku: p.a, name: p.n, qty: cart[k], price: p.pr })), total: tt, lang };
      if (sess) row.user_id = sess.user.id;
      supabase.from('orders').insert(row).then(() => {}, () => {});
      const no = [...orders, { d: new Date().toLocaleDateString('ru-RU'), t: tt, i: its.map(([k, p]) => ({ n: p.n, q: cart[k] })) }];
      setOrders(no); LS.set('eldik-orders', no);
      window.open(wa(text), '_blank');
      setMsg(t('Заказ отправлен в WhatsApp'));
    },
    setCalc: (p) => setCalcS((c) => ({ ...c, ...p })),
    setBrk, setIpk, setBud,
    budgetLabel: () => (lang === 'ru' ? `«${t(BUDGETS[bud])}» — отправить в WhatsApp →` : lang === 'en' ? `"${t(BUDGETS[bud])}" — send to WhatsApp →` : `«${BUDGETS[bud]}» — WhatsApp'ка жөнөтүү →`),
    budgetMsg: () => `Саламатсызбы! Телефон издеп жатам, бюджетим: ${BUDGETS[bud]}. Кандай варианттар бар?`,
    cnt: (k) => (k === 'NPH' ? phones.ip.length + phones.sm.length + phones.rd.length : k === 'NCAM' ? P.length : k),
    lead,
    waClick: (text) => {
      const type = /сатайын|Эски/.test(text) ? 'sell' : /телефондору|барбы/.test(text) ? 'phone_ask' : null;
      if (type) lead(type, text);
    },
    consult: (e) => {
      e.preventDefault();
      const p = e.currentTarget.elements.subP.value;
      if (!phoneOk(p)) { setSubOk(t('+996 жана 9 сан жазыңыз')); return; }
      supabase.from('leads').insert({ type: 'consult', phone: p }).then(() => {}, () => {});
      window.open(wa('Здравствуйте! Нужна консультация инженера. Мой номер: ' + p), '_blank');
      setSubOk(t('Заявка отправлена'));
    },
    saveProfile: (e) => {
      e.preventDefault();
      const f = e.currentTarget.elements;
      const u = { ...user, n: f.uN.value.trim(), p: phoneOk(f.uP.value) ? f.uP.value : '', c: f.uC.value, a: f.uA.value.trim() };
      saveUser(u); setMeOk(t('Сохранено'));
      if (sess) supabase.from('profiles').upsert({ id: sess.user.id, full_name: u.n, phone: u.p, city: u.c, address: u.a, updated_at: new Date().toISOString() }).then(() => {}, () => {});
    },
    sendReturn: (e) => {
      e.preventDefault();
      const f = e.currentTarget.elements;
      lead('return', '', { order: f.rO.value, reason: f.rR.value, comment: f.rT.value });
      window.open(wa(`Здравствуйте! Возврат товара.\nЗаказ/товар: ${f.rO.value}\nПричина: ${f.rR.value}\n${f.rT.value}${user.n ? '\nИмя: ' + user.n : ''}`), '_blank');
    },
    sendDealer: (e) => {
      e.preventDefault();
      const f = e.currentTarget.elements;
      supabase.from('leads').insert({ type: 'dealer', phone: f.dP.value || null, payload: { company: f.dC.value, city: f.dG.value } }).then(() => {}, () => {});
      window.open(wa(`Здравствуйте! Хочу стать дилером ELDIK.KG.\nКомпания: ${f.dC.value}\nГород: ${f.dG.value}\nТелефон: ${f.dP.value}`), '_blank');
    },
    /* auth */
    AM: () => AM[authMode],
    login: () => { if (sess) { setView('me'); setOv('prof'); } else location.hash = 'login'; },
    authMode: (m) => { history.replaceState(null, '', '#' + m); setAuthModeS(m); setApMsg({ text: '', ok: false }); },
    closeAuth: () => { history.replaceState(null, '', location.pathname); setAuthOpen(false); },
    authSubmit: async (e) => {
      e.preventDefault();
      const f = e.currentTarget.elements, m = authMode;
      const em = (f.apEmail.value || '').trim(), pw = f.apPass.value;
      const say = (text, ok = false) => setApMsg({ text, ok });
      if (m !== 'reset' && !/^\S+@\S+\.\S+$/.test(em)) return say('Введите правильный email');
      if (pw.length < 6) return say('Пароль — минимум 6 символов');
      if (m === 'register' && pw !== f.apPass2.value) return say('Пароли не совпадают');
      const ph = f.apPhone ? f.apPhone.value : '';
      if (m === 'register' && ph.replace(/\D/g, '').length > 3 && !phoneOk(ph)) return say('Номер: +996 и 9 цифр');
      say('…', true);
      try {
        if (m === 'login') {
          const { error } = await supabase.auth.signInWithPassword({ email: em, password: pw });
          if (error && /Email not confirmed/i.test(error.message || '')) {
            await supabase.auth.resend({ type: 'signup', email: em }).catch(() => {});
            setPendingEmail(em); setAuthModeS('verify'); say('Мы отправили код на вашу почту', true); return;
          }
          if (error) throw error;
          say('Готово!', true); setTimeout(() => A.closeAuth(), 400);
        } else if (m === 'register') {
          const { data, error } = await supabase.auth.signUp({ email: em, password: pw, options: { data: { full_name: f.apName.value.trim(), phone: phoneOk(ph) ? ph : '' }, emailRedirectTo: location.origin + location.pathname } });
          if (error) throw error;
          if (data.session) { say('Аккаунт создан!', true); setTimeout(() => A.closeAuth(), 500); }
          else { setPendingEmail(em); setAuthModeS('verify'); say('', true); }
        } else {
          const { error } = await supabase.auth.updateUser({ password: pw });
          if (error) throw error;
          say('Пароль изменён', true); setTimeout(() => A.closeAuth(), 700);
        }
      } catch (err) { say(authErr(err)); }
    },
    pendingEmail: () => pendingEmail,
    verifyCode: async (e) => {
      e.preventDefault();
      const code = (e.currentTarget.elements.otp.value || '').replace(/\D/g, '');
      if (code.length < 6) return setApMsg({ text: 'Введите код из письма', ok: false });
      setApMsg({ text: '…', ok: true });
      let res = await supabase.auth.verifyOtp({ email: pendingEmail, token: code, type: 'signup' }).catch((er) => ({ error: er }));
      if (res.error) res = await supabase.auth.verifyOtp({ email: pendingEmail, token: code, type: 'email' }).catch((er) => ({ error: er }));
      if (res.error) return setApMsg({ text: /expired|invalid/i.test(res.error.message || '') ? 'Код неверный или устарел' : authErr(res.error), ok: false });
      setApMsg({ text: 'Готово!', ok: true }); setTimeout(() => A.closeAuth(), 500);
    },
    resendCode: async () => {
      const { error } = await supabase.auth.resend({ type: 'signup', email: pendingEmail }).catch((er) => ({ error: er }));
      setApMsg(error ? { text: authErr(error), ok: false } : { text: 'Новый код отправлен', ok: true });
    },
    forgot: async () => {
      const em = (document.getElementById('apEmail')?.value || '').trim();
      if (!/^\S+@\S+\.\S+$/.test(em)) return setApMsg({ text: 'Введите email, и мы пришлём ссылку для сброса', ok: false });
      const { error } = await supabase.auth.resetPasswordForEmail(em, { redirectTo: location.origin + location.pathname + '#reset' }).catch((e) => ({ error: e }));
      setApMsg(error ? { text: authErr(error), ok: false } : { text: (lang === 'en' ? 'Reset link sent to ' : lang === 'ky' ? 'Сырсөздү алмаштыруу шилтемеси жөнөтүлдү: ' : 'Ссылка для сброса пароля отправлена на ') + em, ok: true });
    },
    logout: async () => { await supabase.auth.signOut().catch(() => {}); saveUser({}); setOrders([]); LS.set('eldik-orders', []); A.closeOv(); },
    /* slider */
    slidesRef, prodsRef,
    onSlidesScroll: (e) => { const sl = e.currentTarget; const c = Math.round(sl.scrollLeft / sl.clientWidth); if (c !== slide) setSlide(c); },
    slide: (d) => showSlide(slide + d),
    showSlide,
    stopAuto: () => clearInterval(autoRef.current),
  };

  const S = {
    lang, theme, snowOn, mega, mi, qInput, q, filt, tab, P, phones, cart, fav, brk, ipk, bud, ov, view, calc, msg, subOk, meOk,
    user, userVer, orders, sess, authOpen, authMode, showPw, apMsg, slide, db,
    favCount: fav.length,
    cartCount: Object.values(cart).reduce((s, n) => s + n, 0),
    userLbl: sess ? (user.n || sess.user.email || '').split(/[ @]/)[0] : user.n ? user.n.split(' ')[0] : '',
    visibleCount: visible().length,
  };

  /* close mega menu on outside click, Esc closes overlays */
  useEffect(() => {
    const onDoc = (e) => { if (!e.target.closest('#mega,#catBtn')) setMega(false); };
    const onKey = (e) => { if (e.key === 'Escape') { setMega(false); setOv(null); if (location.hash === '#account') history.replaceState(null, '', location.pathname + location.search); } };
    document.addEventListener('click', onDoc); document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('click', onDoc); document.removeEventListener('keydown', onKey); };
  }, []);

  const value = useMemo(() => ({ S, A, t }), [S, A, t]);
  return (
    <Ctx.Provider value={value}>
      {admin ? <AdminPage sess={sess} /> : <>
      <X.Chrome />
      <X.Header />
      <X.Hero />
      <X.Benefits />
      <X.Delivery />
      <X.NewYear />
      <X.Brands />
      <X.Catalog />
      <X.Phones />
      <X.Categories />
      <X.Accessories />
      <X.Sell />
      <X.Solutions />
      <X.News />
      <X.Faq />
      <X.Address />
      <X.Consult />
      <X.Footer />
      <X.CartPanel />
      <X.CalcPanel />
      <InfoPanel />
      <AccPanel />
      <X.AuthPage />
      <X.ProfilePanel />
      </>}
    </Ctx.Provider>
  );
}

function flyToCart(btn) {
  const cartBtn = document.getElementById('cartBtn');
  if (!btn || !cartBtn) return;
  const r = btn.getBoundingClientRect(), c = cartBtn.getBoundingClientRect();
  const f = document.createElement('div');
  f.className = 'fly'; f.style.left = r.left + r.width / 2 - 22 + 'px'; f.style.top = r.top - 22 + 'px';
  document.body.appendChild(f);
  requestAnimationFrame(() => { f.style.transform = `translate(${c.left - r.left - r.width / 2 + 40}px,${c.top - r.top + 10}px) scale(.3)`; f.style.opacity = '.2'; });
  setTimeout(() => {
    f.remove(); cartBtn.classList.add('bump');
    const n = document.getElementById('cartN'); n && n.classList.add('pop');
    setTimeout(() => { cartBtn.classList.remove('bump'); n && n.classList.remove('pop'); }, 500);
  }, 700);
}
