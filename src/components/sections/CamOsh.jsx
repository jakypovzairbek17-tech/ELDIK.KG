import { Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext.jsx';

/** Plain text about cameras in Osh: what people search for, and what search engines read. */
export default function CamOsh() {
  const { t } = useApp();
  return (
    <section className="camosh">
      <div className="wrap">
        <h2>{t('Камеры видеонаблюдения в Оше')}</h2>
        <p>{t('Продаём камеры в Оше: Wi‑Fi и 4G камеры, камеры на солнечной панели, комплекты видеонаблюдения для дома, магазина и офиса. Подберём камеру под ваш бюджет и установим. Наш адрес: г. Ош, ул. Алымбек Датка, 428.')}</p>
        <Link className="btn g" to="/catalog">{t('Камеры и цены')}</Link>
      </div>
    </section>
  );
}
