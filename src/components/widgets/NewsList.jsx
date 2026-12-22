import { Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext.jsx';
import { ARTICLES } from '@/data/news.js';

export default function NewsList({ skip }) {
  const { t } = useApp();
  return ARTICLES.filter((a) => a.id !== skip).map((a) => (
    <Link className="news" key={a.id} to={'/news/' + a.id}>
      <div className="im"><img src={a.img} alt={t(a.title)} loading="lazy" /><span>{t(a.tag)}</span></div>
      <div className="bd"><time>{a.date}</time><h3>{t(a.title)}</h3></div>
    </Link>
  ));
}
