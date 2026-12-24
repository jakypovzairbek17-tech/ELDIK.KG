import { useEffect, useState } from 'react';
import { Download, X } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { askInstall, isIOS, isStandalone, subscribe } from '@/lib/install';

export default function InstallButton() {
  const { t } = useApp();
  const { pathname } = useLocation();
  const [help, setHelp] = useState(false);
  const [hidden, setHidden] = useState(() => isStandalone() || location.protocol === 'file:');

  useEffect(() => subscribe(() => { if (isStandalone()) setHidden(true); }), []);
  useEffect(() => {
    const done = () => setHidden(true);
    window.addEventListener('appinstalled', done);
    return () => window.removeEventListener('appinstalled', done);
  }, []);

  if (hidden || pathname.startsWith('/admin')) return null;

  const steps = isIOS()
    ? ['Сайтты Safari браузеринде ачыңыз', 'Бөлүшүү баскычын басыңыз (квадрат жана жогору караган жебе)', '«На экран Домой» дегенди тандап, «Добавить» басыңыз']
    : ['Сайтты Chrome браузеринде ачыңыз', 'Жогору жактагы ⋮ менюну басыңыз', '«Установить приложение» же «Добавить на главный экран» дегенди тандаңыз'];

  return (
    <>
      <button type="button" className="inst-btn" onClick={async () => { if (!(await askInstall())) setHelp(true); }}>
        <Download size={18} aria-hidden="true" />{t('Установить')}
      </button>
      {help && (
        <div className="inst-back" onClick={() => setHelp(false)}>
          <div className="inst-box" role="dialog" aria-modal="true" aria-label={t('Установить приложение ELDIK')} onClick={e => e.stopPropagation()}>
            <button type="button" className="inst-x" aria-label={t('Закрыть')} onClick={() => setHelp(false)}><X size={18} /></button>
            <img src="/ELDIK.KG/img/app-192.png" alt="" width="64" height="64" />
            <h3>{t('Установить приложение ELDIK')}</h3>
            <ol>{steps.map(s => <li key={s}>{t(s)}</li>)}</ol>
          </div>
        </div>
      )}
    </>
  );
}
