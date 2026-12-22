# ELDIK.KG — React

Интернет-дүкөн: камералар, сигнализация, телефондор. **React 18 + React Router 6 + Vite**, маалымат базасы — **Supabase**.

## Долбоордун түзүлүшү

```
ELDIK.KG/
├─ src/                          ⬅ БАРДЫК КОД ушул жерде
│  ├─ index.html                 Vite кирүү чекити
│  ├─ main.jsx                   Router: BrowserRouter (сайтта) / MemoryRouter (файлдан)
│  ├─ styles.css                 Дизайн
│  ├─ constants.js               Жалпы константалар
│  ├─ app/
│  │  ├─ App.jsx                 Маршруттар (<Routes>)
│  │  └─ base.js                 basename: /ELDIK.KG же өз домен
│  ├─ context/
│  │  └─ AppContext.jsx          Дүкөндүн абалы: каталог, корзина, кирүү, тил, тема
│  ├─ pages/                     HomePage, CatalogPage, CartPage, AuthPage, AccountPage, NotFoundPage
│  ├─ components/
│  │  ├─ layout/                 Chrome (заставка), Header, Footer
│  │  ├─ sections/               Hero, Catalog, Phones, Accessories, Delivery… (ар бири өз файлында)
│  │  ├─ panels/                 CartPanel, CalcPanel, AuthView, AccountView, InfoPanel, AccPanel
│  │  ├─ catalog/                ProductCard
│  │  ├─ checkout/               CheckoutModal (заказ → Supabase RPC place_order)
│  │  ├─ widgets/                ProductList, ModelList, PhoneCards, MapCard… (ар бири өз файлында)
│  │  └─ ui/                     Icon, PhoneInput, Snow, Raw
│  ├─ features/
│  │  └─ admin/                  Админ панель
│  │     ├─ AdminLayout.jsx      Корголгон каркас + меню (NavLink, <Outlet/>)
│  │     ├─ pages/               DashboardPage, ProductsPage, PhonesPage, OrdersPage, LeadsPage
│  │     ├─ components/          ui.jsx (Modal, Photo, Help, Toasts), charts.jsx
│  │     ├─ api.js               Supabase + сүрөт жүктөө
│  │     └─ constants.js
│  ├─ services/supabase.js       Supabase кардары
│  ├─ hooks/useDecor.js          Анимациялар
│  ├─ lib/                       i18n (RU/EN/KG), util, renders, heroArt
│  └─ data/catalog.js            Офлайн запастык каталог
├─ img/                          Товарлардын сүрөттөрү
├─ index.html, 404.html          ⚠ КУРУЛГАН сайт (GitHub Pages үчүн) — колго өзгөртпөңүз
├─ package.json
├─ vite.config.js                Кадимки курулуш → dist/
└─ vite.single.config.js         Бир файлдык курулуш → index.html (GitHub Pages)
```

Импорттор `@/…` алиасы менен жазылат (`@` = `src/`).

## Маршруттар

| URL | Барак |
|---|---|
| `/` | Башкы бет (дүкөн) |
| `/catalog?cat=&sub=&q=&tag=&sort=&min=&max=&stock=1` | Каталог: чыпкалар, издөө, иреттөө (URL'де сакталат) |
| `/cart` | Себет: тандоо, саны, заказ берүү (жеткирүү/өзү алып кетүү, QR/накталай) |
| `/login`, `/register`, `/reset` | Кирүү / катталуу / сырсөз |
| `/account/:view` | Жеке кабинет (me, orders, fav, delivery…) |
| `/admin` | Админ: башкы бет |
| `/admin/products`, `/admin/phones`, `/admin/orders`, `/admin/leads` | Админ бөлүмдөрү |
| `*` | 404 |

## Иштетүү

```
npm install
npm run dev          # http://localhost:5173
npm run build        # dist/ — Vercel/Netlify үчүн
npm run build:pages  # index.html + 404.html — GitHub Pages үчүн
```

## GitHub Pages

Сайт: https://jakypovzairbek17-tech.github.io/ELDIK.KG/

Pages репонун башкы папкасынан иштейт, ошондуктан ал жердеги `index.html` — `src/`тен курулган даяр сайт.
`404.html` анын көчүрмөсү: терең шилтемелер (`/ELDIK.KG/admin/products`) ушул аркылуу ачылат.
Коддо өзгөртүү киргизгенден кийин:
```
npm run build:pages
git add -A && git commit -m "Update" && git push
```

## Supabase
- Долбоор: eldik-kg (Франкфурт)
- Таблицалар: products, phones, orders, leads, profiles
- Админ укугу: `private.admins` таблицасындагы email'дер (RLS)

## State: Redux Toolkit
`src/store` — `cartSlice`, `favoritesSlice`, `catalogSlice` (async thunk `loadCatalog`). UI state (theme, language, panels, auth) stays in `AppContext`.

## Product page
`/product/:id` — SKU, or `ph:<model>` for phones. Description and specs are edited in the admin panel.

## Database security
`supabase/schema.sql` — tables and Row Level Security policies. Orders are created only through `place_order`.

## Auto translation
On save, the admin panel translates product name, description and specs into RU / KY / EN (MyMemory public API, about 5 000 characters a day without a key) and stores them in the `i18n` column.
