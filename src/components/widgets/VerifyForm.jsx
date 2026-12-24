import { useApp } from '@/context/AppContext.jsx';

/** Катта код эмес, шилтеме келет (Supabase'тин стандарт каты), ошондуктан адамга шилтемени басууну айтабыз. */
export default function VerifyForm() {
  const { S, A, t } = useApp();
  return (
    <form id="apForm" className="otp" onSubmit={(e) => { e.preventDefault(); A.authMode('login'); }} noValidate>
      <p className="otp-to">{t('Письмо отправлено на')} <b>{A.pendingEmail()}</b></p>
      <p className="ap-note">{t('Откройте письмо и нажмите ссылку «Confirm email address». Затем вернитесь сюда и войдите.')}</p>
      <button className="btn" id="apSubmit">{t('Я подтвердил — войти')}</button>
      <p id="apMsg" aria-live="polite" className={S.apMsg.text ? (S.apMsg.ok ? 'ok' : 'err') : ''}>{t(S.apMsg.text)}</p>
      <div className="ap-row">
        <button type="button" className="lk" onClick={A.resendCode}>{t('Отправить письмо ещё раз')}</button>
        <button type="button" className="lk" onClick={() => A.authMode('register')}>{t('Изменить email')}</button>
      </div>
      <p className="ap-note">{t('Не пришло письмо? Проверьте папку «Спам».')}</p>
    </form>
  );
}
