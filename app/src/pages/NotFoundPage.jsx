import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="nf">
      <div>
        <b>404</b>
        <h1>Бет табылган жок</h1>
        <p>Страница не найдена</p>
        <Link className="btn" to="/">Башкы бетке · На главную</Link>
      </div>
    </section>
  );
}
