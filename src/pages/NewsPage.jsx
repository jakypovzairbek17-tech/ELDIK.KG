import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useApp } from '@/context/AppContext.jsx';
import Chrome from '@/components/layout/Chrome.jsx';
import Header from '@/components/layout/Header.jsx';
import Footer from '@/components/layout/Footer.jsx';
import CalcPanel from '@/components/panels/CalcPanel.jsx';
import InfoPanel from '@/components/panels/InfoPanel.jsx';
import NewsList from '@/components/widgets/NewsList.jsx';
import Icon from '@/components/ui/Icon.jsx';
import { ARTICLES } from '@/data/news.js';
import { wa } from '@/lib/util.js';

/** /news — all articles; /news/:id — one article. */
export default function NewsPage() {
  const { id } = useParams();
  const { S, t } = useApp();
  const a = ARTICLES.find((x) => x.id === id);
  const tx = a ? a[S.lang] || a.ru : null;
  useEffect(() => { window.scrollTo(0, 0); }, [id]);
  useEffect(() => { document.title = (a ? t(a.title) : t('Новости и статьи')) + ' | ELDIK.KG'; }, [a, S.lang]);

  return (
    <>
      <Chrome />
      <Header />
      <main className="catpage prodpage">
        <div className="wrap">
          <nav className="crumbs" aria-label="breadcrumb">
            <Link to="/">{t('Главная')}</Link><Icon n="chevron-right" className="i" />
            {a ? <><Link to="/news">{t('Новости и статьи')}</Link><Icon n="chevron-right" className="i" /><span>{t(a.title)}</span></> : <span>{t('Новости и статьи')}</span>}
          </nav>
          {a ? (
            <>
              <article className="art">
                <h1>{t(a.title)}</h1>
                <time>{a.date}</time>
                <div className="art-img"><img src={a.img} alt={t(a.title)} /></div>
                <p className="art-lead">{tx.lead}</p>
                {tx.body.map(([h, p]) => <section key={h}><h2>{h}</h2><p>{p}</p></section>)}
                <div className="pd-act">
                  <Link className="oh-b pri" to={'/catalog?cat=' + encodeURIComponent(a.cat)}><Icon n="shopping-cart" className="i" />{t('Смотреть камеры')}</Link>
                  <a className="oh-b wa" href={wa('Здравствуйте! Хочу консультацию по видеонаблюдению')} target="_blank" rel="noopener"><Icon n="message-circle" className="i" />{t('Консультация в WhatsApp')}</a>
                </div>
              </article>
              <h2 className="art-more">{t('Читайте также')}</h2>
              <div className="news-grid"><NewsList skip={a.id} /></div>
            </>
          ) : (
            <>
              <h1 className="art-more">{t('Новости и статьи')}</h1>
              <div className="news-grid"><NewsList /></div>
            </>
          )}
        </div>
      </main>
      <Footer />
      <CalcPanel />
      <InfoPanel />
    </>
  );
}
