// Android/компьютердеги орнотуу сунушу React жүктөлгөнгө чейин келиши мүмкүн, ошондуктан бул жерде кармайбыз
let prompt = null;
const subs = new Set();
const emit = () => subs.forEach(f => f());

window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; emit(); });
window.addEventListener('appinstalled', () => { prompt = null; emit(); });

if ('serviceWorker' in navigator && location.pathname.startsWith('/ELDIK.KG/')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/ELDIK.KG/sw.js').catch(() => {}));
}

export const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
export const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
export const subscribe = f => { subs.add(f); return () => subs.delete(f); };

/** Системалык терезени ачат. Ал жок болсо false кайтарат. */
export async function askInstall() {
  if (!prompt) return false;
  const p = prompt;
  prompt = null;
  p.prompt();
  await p.userChoice;
  return true;
}
