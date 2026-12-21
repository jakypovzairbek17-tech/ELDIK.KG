import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import Raw from '@/components/ui/Raw.jsx';
import { svg, iph, phone } from '@/lib/renders.js';
import { CAT, NEWS, PH } from '@/data/catalog.js';
import { wa, fmt } from '@/lib/util.js';
import { BUDGETS, GIS_URL, MAP_Q } from '@/constants.js';

export default function VerifyForm() {
  const { S, A, t } = useApp();
  return (
    <form id="apForm" className="otp" onSubmit={A.verifyCode} noValidate>
      <p className="otp-to">{t('Код отправлен на')} <b>{A.pendingEmail()}</b></p>
      <label>{t('Код из письма')}
        <input name="otp" className="otp-in" inputMode="numeric" autoComplete="one-time-code" maxLength={8} placeholder="••••••" autoFocus
          onChange={(e) => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 8); }} />
      </label>
      <button className="btn" id="apSubmit">{t('Подтвердить')}</button>
      <p id="apMsg" aria-live="polite" className={S.apMsg.text ? (S.apMsg.ok ? 'ok' : 'err') : ''}>{t(S.apMsg.text)}</p>
      <div className="ap-row">
        <button type="button" className="lk" onClick={A.resendCode}>{t('Отправить код ещё раз')}</button>
        <button type="button" className="lk" onClick={() => A.authMode('register')}>{t('Изменить email')}</button>
      </div>
      <p className="ap-note">{t('Не пришло письмо? Проверьте папку «Спам».')}</p>
    </form>
  );
}
