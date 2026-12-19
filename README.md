# ELDIK.KG — React

Сайт React + Vite менен жазылган, маалымат базасы — Supabase.

## Папкалар
```
src/
  App.jsx               — сайттын «мээси»: абал (корзина, тил, тема, кирүү), бардык аракеттер
  main.jsx              — баштоо файлы
  styles.css            — бардык дизайн (CSS)
  useEffects.js         — анимациялар: заставка, толкун, жарык, пайда болуу
  components/
    Sections.jsx        — сайттын бөлүмдөрү (шапка, баннер, каталог, телефондор, футер…)
    Dyn.jsx             — өзгөрүп туруучу бөлүктөр (товарлар тизмеси, корзина, телефон моделдери…)
    Icon.jsx, PhoneInput.jsx (+996 маскасы), Snow.jsx (кар)
  data/catalog.js       — товарлар жана телефондор (база жеткиликсиз болсо колдонулат)
  lib/
    supabase.js         — Supabase туташуусу
    i18n.js, i18n-dict.js — RU / EN / KG котормолор
    renders.js          — камералардын жана телефондордун SVG сүрөттөрү
    util.js             — WhatsApp, баа форматы, +996
```

## Компьютерде иштетүү
```
npm install
npm run dev
```
Анан браузерде http://localhost:5173 ачыңыз.

## Vercel'ге чыгаруу
1. Бул папканы GitHub'ка жүктөңүз.
2. vercel.com → Add New → Project → репону тандаңыз.
3. Framework: Vite (өзү таанып алат). Deploy.
4. Чыккан даректи Supabase → Authentication → URL Configuration → Site URL'ге жазыңыз.

## Supabase
- Долбоор: eldik-kg (Франкфурт)
- Таблицалар: products, phones, orders, leads, profiles
- Бааны өзгөртүү: supabase.com → eldik-kg → Table Editor → products / phones
