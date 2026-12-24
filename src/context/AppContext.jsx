import { createContext, useContext, useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { cartActions } from '@/store/cartSlice.js';
import { favoritesActions } from '@/store/favoritesSlice.js';
import { loadCatalog } from '@/store/catalogSlice.js';
import { phPrice, isRange } from '@/lib/price.js';
import { supabase } from '@/services/supabase.js';
import { translate } from '@/lib/i18n.js';
import { LS, wa, fmt, phoneOk, reduceMotion } from '@/lib/util.js';
import { BUDGETS } from '@/constants.js';
import { BASENAME } from '@/app/base.js';
import useDecor from '@/hooks/useDecor.js';

/**
 * AppContext — the store-front state (catalog, cart, favourites, auth, UI flags)
 * and the actions that change it. Routing is handled by react-router; this
 * provider only reacts to the current location.
 */
const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

const AM = {
  login: ['Вход в аккаунт', 'Рады видеть вас снова', 'Войти'],
  register: ['Создать аккаунт', 'Это займёт меньше минуты', 'Зарегистрироваться'],
  reset: ['Новый пароль', 'Придумайте новый пароль для входа', 'Сохранить пароль'],
  verify: ['Подтвердите email', 'Мы отправили письмо на вашу почту', 'Подтвердить'],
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

const PH_BRANDS = { ip: 'iPhone', sm: 'Samsung', rd: 'Redmi / Xiaomi' };
const AUTH_PATHS = ['/login', '/register', '/reset'];

/** Normalise an order (from the database or just placed) for the order history. */
const mapOrder = (o) => ({
  no: o.id, d: new Date(o.created_at).toLocaleDateString('ru-RU'), t: o.total, status: o.status || 'new',
  name: o.customer_name ?? o.name ?? '', phone: o.phone || '', city: o.city || '', address: o.address || '',
  delivery: o.delivery || 'delivery', payment: o.payment || 'cash', comment: o.comment || '',
  i: (o.items || []).map((x) => ({ sku: x.sku, n: x.name, q: x.qty, p: x.price })),
});

export function AppProvider({ children }) {
  const loc = useLocation();
  const navigate = useNavigate();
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
  // catalog, cart and favourites live in the Redux store (src/store)
  const dispatch = useDispatch();
  const P = useSelector((st) => st.catalog.products);
  const phones = useSelector((st) => st.catalog.phones);
  const catalogStatus = useSelector((st) => st.catalog.status);
  const cart = useSelector((st) => st.cart);
  const fav = useSelector((st) => st.favorites);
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
  const [authReady, setAuthReady] = useState(false);
  const pathRef = useRef('/');
  const [authMode, setAuthModeS] = useState('login');
  const [showPw, setShowPw] = useState(false);
  const [apMsg, setApMsg] = useState({ text: '', ok: false });
  const [pendingEmail, setPendingEmail] = useState('');
  const [slide, setSlide] = useState(0);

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
      (tab === 'all' || p.t === tab) && (!q || (p.n + ' ' + p.c + ' ' + translate(p.n, 'en') + ' ' + translate(p.n, 'ky')).toLowerCase().includes(q)));
  /** Resolve a cart / favourite / page key: product SKU or 'ph:<model>'. */
  const item = (k) => {
    if (!String(k).startsWith('ph:')) return P.find((p) => p.a === k) || null;
    const n = String(k).slice(3);
    for (const b of Object.keys(phones)) {
      const m = (phones[b] || []).find((x) => x[0] === n);
      if (m) return { n: m[0], pr: phPrice(m[1]), a: m[0], img: m[7] || '', r: 'cube', ph: true, pt: m[1], c: 'Телефоны', brand: PH_BRANDS[b], spec: m[2] || '', desc: m[8] || '', specs: m[9] || '', i18n: m[10] || null, s: 1 };
    }
    return null;
  };
  const hasRange = (keys) => keys.some((k) => { const p = item(k); return p?.ph && isRange(p.pt); });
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
  /** Scroll to a home-page section; from another page go home first. */
  const scrollToId = (id) => { const el = document.getElementById(id); if (el && loc.pathname === '/') el.scrollIntoView({ behavior: 'smooth' }); else navigate('/', { state: { scroll: id } }); };

  /* ---------- theme / lang ---------- */
  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light');
    LS.set('eldik-theme', theme);
  }, [theme]);
  useEffect(() => { document.documentElement.lang = lang; LS.set('eldik-lang', lang); }, [lang]);

  /* ---------- Supabase: data + auth ---------- */
  useEffect(() => { dispatch(loadCatalog()); }, [dispatch]);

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
      const { data } = await supabase.from('orders').select('*').order('created_at', { ascending: false }).limit(50);
      if (data?.length) setOrders(data.map(mapOrder).reverse());
    } catch { /* offline */ }
  };

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((ev, s) => {
      setSess(s); setAuthReady(true);
      if (ev === 'PASSWORD_RECOVERY') navigate('/reset');
      if (s && (ev === 'SIGNED_IN' || ev === 'INITIAL_SESSION')) setTimeout(() => loadAccount(s), 0);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  /* ---------- route → UI state ---------- */
  const path = loc.pathname;
  pathRef.current = path;
  const authOpen = AUTH_PATHS.includes(path);
  useEffect(() => {
    if (AUTH_PATHS.includes(path)) {
      if (sessRef.current && path !== '/reset') { navigate('/', { replace: true }); return; }
      setAuthModeS(path.slice(1)); setApMsg({ text: '', ok: false }); scrollTo(0, 0);
    }
    if (path.startsWith('/account')) { setOv('prof'); setView(path.split('/')[2] || 'me'); setMeOk(''); scrollTo(0, 0); }
    else setOv((o) => (o === 'prof' ? null : o));
  }, [path]);
  useEffect(() => { document.body.style.overflow = authOpen || ov === 'prof' ? 'hidden' : ''; }, [authOpen, ov]);
  useEffect(() => { const to = sess && sessionStorage.getItem('eldik-after'); if (to) { sessionStorage.removeItem('eldik-after'); navigate(to === 'cart' ? '/cart' : '/admin'); } }, [sess]);

  /* ---------- hero slider ---------- */
  const showSlide = (i) => { const sl = slidesRef.current; if (!sl) return; const n = sl.children.length; const c = (i + n) % n; sl.scrollTo({ left: sl.clientWidth * c, behavior: 'smooth' }); };
  useEffect(() => {
    if (reduceMotion()) return;
    autoRef.current = setInterval(() => showSlide(slideRef.current + 1), 7000);
    return () => clearInterval(autoRef.current);
  }, []);
  useEffect(() => { const sl = slidesRef.current; if (sl) [...sl.children].forEach((x, i) => x.classList.toggle('on', i === slide)); }, [slide]);

  /* ---------- decorative effects ---------- */
  useDecor(path);

  /* ---------- actions ---------- */
  const A = {
    t, fmt, visible, cartTotal, calcRows, item, hasRange,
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
    go: (c) => { setMega(false); navigate(c ? '/catalog?cat=' + encodeURIComponent(c) : '/catalog'); },
    scrollTo: scrollToId,
    setQInput,
    search: (e) => { e.preventDefault(); const v = qInput.trim(); setMega(false); navigate(v ? '/catalog?q=' + encodeURIComponent(v) : '/catalog'); },
    searchFor: (v) => { setQInput(v); navigate('/catalog?q=' + encodeURIComponent(v)); },
    resetFilters: () => { setQ(''); setQInput(''); setFilt(null); setTab('all'); },
    recTitle: () => t(q ? 'Результаты поиска' : filt || 'Рекомендации'),
    setTab,
    scrollProds: (d) => prodsRef.current?.scrollBy({ left: 262 * d, behavior: 'smooth' }),
    toggleFav: (i) => dispatch(favoritesActions.toggle(i)),
    toggleCart: (i, e) => {
      const adding = !cart[i];
      dispatch(cartActions.toggle(i));
      if (adding && e && !reduceMotion()) flyToCart(e.currentTarget);
    },
    addMany: (list) => { dispatch(cartActions.addMany(list)); navigate('/cart'); },
    removeFromCart: (k) => dispatch(cartActions.remove(k)),
    setQty: (k, v) => dispatch(cartActions.setQty({ key: k, qty: v })),
    saveContacts: (u) => saveUser({ ...user, ...u }),
    orderPlaced: (o) => { const no = [...orders, mapOrder({ ...o, created_at: new Date().toISOString(), status: 'new' })]; setOrders(no); LS.set('eldik-orders', no); },
    qty: (k, d) => dispatch(cartActions.change({ key: k, delta: d })),
    open: (x) => setOv(x),
    prof: (v) => navigate('/account/' + v),
    closeOv: () => { if (path.startsWith('/account')) navigate('/'); else setOv(null); },
    ovClick: (e) => { if (e.target === e.currentTarget) setOv(null); },
    order: () => navigate('/cart'),
    setCalc: (p) => setCalcS((c) => ({ ...c, ...p })),
    setBrk, setIpk, setBud,
    budgetLabel: () => (lang === 'ru' ? `«${t(BUDGETS[bud])}» — отправить в WhatsApp →` : lang === 'en' ? `"${t(BUDGETS[bud])}" — send to WhatsApp →` : `«${BUDGETS[bud]}» — WhatsApp'ка жөнөтүү →`),
    budgetMsg: () => `Саламатсызбы! Телефон издеп жатам, бюджетим: ${BUDGETS[bud]}. Кандай варианттар бар?`,
    cnt: (k) => (k === 'NPH' ? phones.ip.length + phones.sm.length + phones.rd.length : k === 'NCAM' ? P.length : k),
    lead,
    waClick: (text) => {
      const type = /сатайын|Эски/.test(text) ? 'sell' : /телефондору|барбы/.test(text) ? 'phone_ask' : null;
      if (type) lead(type, text, { via: 'wa_click' });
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
    login: () => navigate(sess ? '/account/me' : '/login'),
    go_: (to) => navigate(to),
    authMode: (m) => navigate('/' + m, { replace: true }),
    closeAuth: () => { if (AUTH_PATHS.includes(pathRef.current)) navigate('/', { replace: true }); },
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
            setPendingEmail(em); setAuthModeS('verify'); say('Мы отправили письмо на вашу почту', true); return;
          }
          if (error) throw error;
          say('Готово!', true); setTimeout(() => A.closeAuth(), 400);
        } else if (m === 'register') {
          const { data, error } = await supabase.auth.signUp({ email: em, password: pw, options: { data: { full_name: f.apName.value.trim(), phone: phoneOk(ph) ? ph : '' }, emailRedirectTo: location.origin + BASENAME + '/' } });
          if (error) throw error;
          // Мурун катталган email: Supabase ката бербейт, бирок кат да жөнөтпөйт (identities бош келет)
          if (data.user && data.user.identities?.length === 0) { setAuthModeS('login'); say('Этот email уже зарегистрирован — войдите'); return; }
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
      setApMsg(error ? { text: authErr(error), ok: false } : { text: 'Письмо отправлено ещё раз', ok: true });
    },
    forgot: async () => {
      const em = (document.getElementById('apEmail')?.value || '').trim();
      if (!/^\S+@\S+\.\S+$/.test(em)) return setApMsg({ text: 'Введите email, и мы пришлём ссылку для сброса', ok: false });
      const { error } = await supabase.auth.resetPasswordForEmail(em, { redirectTo: location.origin + BASENAME + '/reset' }).catch((e) => ({ error: e }));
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
    user, userVer, orders, sess, authReady, authOpen, authMode, showPw, apMsg, slide, catalogStatus,
    favCount: fav.length,
    cartCount: Object.values(cart).reduce((s, n) => s + n, 0),
    userLbl: sess ? (user.n || sess.user.email || '').split(/[ @]/)[0] : user.n ? user.n.split(' ')[0] : '',
    visibleCount: visible().length,
  };

  /* on inner pages, in-page anchors (#address, #faq…) lead back to the home page section */
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a || path === '/') return;
      const id = a.getAttribute('href').slice(1);
      if (!id || document.getElementById(id)) return;
      e.preventDefault(); navigate('/', { state: { scroll: id } });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [path]);

  /* close mega menu on outside click, Esc closes overlays */
  useEffect(() => {
    const onDoc = (e) => { if (!e.target.closest('#mega,#catBtn')) setMega(false); };
    const onKey = (e) => { if (e.key === 'Escape') { setMega(false); setOv(null); if (location.pathname.replace(BASENAME, '').startsWith('/account')) navigate('/'); } };
    document.addEventListener('click', onDoc); document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('click', onDoc); document.removeEventListener('keydown', onKey); };
  }, []);

  const value = useMemo(() => ({ S, A, t }), [S, A, t]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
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
