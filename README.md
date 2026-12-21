# ELDIK.KG — React

Сайт React + Vite менен жазылган, маалымат базасы — Supabase.

## Папкалар
```
app/
  index.html            — сайттын баштапкы HTML'и (Vite)
app/src/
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

## GitHub Pages (азыркы сайт)
Сайт: https://jakypovzairbek17-tech.github.io/ELDIK.KG/

Репонун башкы папкасындагы `index.html` — даяр курулган сайт (бир файл).
Коддо бир нерсе өзгөртсөңүз, аны жаңылоо үчүн:
```
npm run build:pages
git add index.html && git commit -m "Update site" && git push
```

## Vercel'ге чыгаруу
1. Бул папканы GitHub'ка жүктөңүз.
2. vercel.com → Add New → Project → репону тандаңыз.
3. Framework: Vite (өзү таанып алат). Deploy.
4. Чыккан даректи Supabase → Authentication → URL Configuration → Site URL'ге жазыңыз.

## Supabase
- Долбоор: eldik-kg (Франкфурт)
- Таблицалар: products, phones, orders, leads, profiles
- Бааны өзгөртүү: supabase.com → eldik-kg → Table Editor → products / phones

## Архитектура (React 18 + React Router 6 + Vite)

```
app/src/
├─ main.jsx                 # BrowserRouter (сайтта) / MemoryRouter (файлдан ачканда)
├─ app/
│  ├─ App.jsx               # Маршруттар (Routes)
│  └─ base.js               # basename: /ELDIK.KG же домен
├─ context/AppContext.jsx   # Дүкөндүн абалы: каталог, корзина, кирүү, тил, тема
├─ pages/                   # Барактар: HomePage, AuthPage, AccountPage, NotFoundPage
├─ components/
│  ├─ layout/               # Chrome (заставка), Header, Footer
│  ├─ sections/             # Башкы барактын бөлүмдөрү (Hero, Catalog, Phones…)
│  ├─ panels/               # Корзина, калькулятор, кирүү, кабинет, аксессуарлар, маалымат
│  ├─ widgets/              # Майда бөлүктөр (ProductList, ModelList, MapCard…)
│  └─ ui/                   # Icon, PhoneInput, Snow, Raw
├─ features/admin/          # Админ панель
│  ├─ AdminLayout.jsx       # Корголгон каркас + меню (NavLink)
│  ├─ pages/                # Dashboard, Products, Phones, Orders, Leads
│  ├─ components/           # UI (Modal, Photo, Help, Toasts) жана диаграммалар
│  ├─ api.js                # Supabase + сүрөт жүктөө
│  └─ constants.js
├─ services/supabase.js     # Supabase кардары
├─ hooks/useDecor.js        # Анимациялар
├─ lib/                     # i18n, util, renders, heroArt
├─ data/catalog.js          # Офлайн запастык маалымат
└─ constants.js
```

### Маршруттар
| URL | Барак |
|---|---|
| `/` | Башкы бет (дүкөн) |
| `/login`, `/register`, `/reset` | Кирүү / катталуу / сырсөз |
| `/account/:view` | Жеке кабинет (me, orders, fav, delivery…) |
| `/admin` | Админ: башкы бет |
| `/admin/products`, `/admin/phones`, `/admin/orders`, `/admin/leads` | Админ бөлүмдөрү |
| `*` | 404 |

GitHub Pages'те терең шилтемелер (`/ELDIK.KG/admin/products`) `404.html` аркылуу иштейт — ал `index.html`дин көчүрмөсү (`npm run build:pages` өзү жасайт). Эски `#admin`, `#login` шилтемелери жаңы маршруттарга өзү багытталат.
