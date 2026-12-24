import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext.jsx';
import { isAdmin, supabase } from './api.js';
import { I, Toasts } from './components/ui.jsx';

const NAV = [
  ['', 'layout-dashboard', 'Башкы бет'],
  ['products', 'package', 'Товарлар'],
  ['phones', 'smartphone', 'Телефондор'],
  ['orders', 'receipt', 'Заказдар'],
  ['leads', 'phone-call', 'Арыздар'],
  ['season', 'sparkles', 'Жасалга'],
];

/** /admin/* — guarded shell: sidebar, top bar and the nested admin pages. */
export default function AdminLayout() {
  const { S } = useApp();
  const { sess, authReady } = S;
  const nav = useNavigate();
  const { pathname } = useLocation();
  const [ok, setOk] = useState(null);
  const [side, setSide] = useState(false);

  useEffect(() => {
    if (!authReady) return;
    if (!sess) { setOk(false); return; }
    setOk(null);
    isAdmin().then(setOk);
  }, [sess, authReady]);
  useEffect(() => { setSide(false); scrollTo(0, 0); }, [pathname]);

  const logout = async () => { await supabase.auth.signOut(); nav('/'); };
  const key = pathname.replace(/^\/admin\/?/, '').split('/')[0];
  const title = (NAV.find((n) => n[0] === key) || NAV[0])[2];

  if (!authReady || ok === null || !sess || !ok) {
    return (
      <section id="adminPage" className="ad-gate">
        <div className="gate-card">
          <div className="gate-logo"><span><I n="shield-check" s={32} /></span><b>ELDIK<i>.KG</i></b><small>Админ панель</small></div>
          {!authReady || (sess && ok === null) ? <p>Текшерилүүдө…</p>
            : !sess ? <><p>Админ панелге кирүү үчүн аккаунтуңузга кириңиз.</p><Link className="ad-btn pri" to="/login" onClick={() => sessionStorage.setItem('eldik-after', 'admin')}>Кирүү</Link></>
            : <><p>Бул аккаунтта ({sess.user.email}) админ укугу жок.</p><button className="ad-btn" onClick={logout}>Башка аккаунт менен кирүү</button></>}
          <Link className="ad-link2" to="/">← Сайтка кайтуу</Link>
        </div>
      </section>
    );
  }

  const em = sess.user.email || '';
  return (
    <section id="adminPage" className={'ad-shell' + (side ? ' side-open' : '')}>
      <aside className="ad-side">
        <div className="side-logo"><span className="lg"><I n="shield-check" s={20} /></span><b>ELDIK<i>.KG</i></b></div>
        <div className="side-me"><div className="av">{em.charAt(0).toUpperCase()}</div><b>{em.split('@')[0]}</b><small>Администратор</small></div>
        <div className="side-cap">Навигация</div>
        <nav>
          {NAV.map(([to, icon, label]) => (
            <NavLink key={to} to={to ? '/admin/' + to : '/admin'} end={!to} className={({ isActive }) => (isActive ? 'on' : '')}>
              <span><I n={icon} /></span>{label}
            </NavLink>
          ))}
        </nav>
        <div className="side-cap">Сайт</div>
        <nav>
          <Link to="/"><span><I n="globe" /></span>Сайтты ачуу</Link>
          <button onClick={logout}><span><I n="log-out" /></span>Чыгуу</button>
        </nav>
      </aside>
      <div className="ad-scrim" onClick={() => setSide(false)} />
      <div className="ad-main">
        <header className="ad-head">
          <button className="burger" onClick={() => setSide(!side)} aria-label="Меню"><I n="menu" s={20} /></button>
          <div className="crumb"><small>Админ · {title}</small><b>{title}</b></div>
          <div className="head-r"><span className="ad-muted hide-sm">{em}</span><div className="av sm">{em.charAt(0).toUpperCase()}</div></div>
        </header>
        <Toasts />
        <div className="ad-content">
          {key ? <section className="card"><Outlet /></section> : <Outlet />}
        </div>
      </div>
    </section>
  );
}
