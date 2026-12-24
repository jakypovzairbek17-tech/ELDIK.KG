import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import PhoneInput from '@/components/ui/PhoneInput.jsx';
import Snow from '@/components/ui/Snow.jsx';
import { img } from '@/data/images.js';
import { useSeason } from '@/services/season.js';
import { wa } from '@/lib/util.js';
import { R, heroPhone } from '@/lib/renders.js';
import { heroCam, heroAlarm, heroAcademy, heroPhones, promoRouter, promoKit } from '@/lib/heroArt.js';
import { GIS_URL } from '@/constants.js';
import { LangSwitch, NavLinks, MegaNav, MegaPan, Dots, ProdTabs, ProductList, PhoneCards, BrandTabs, KindTabs, ModelList, BudgetChips, CatList, NewsList, CartItems, CartTotal, CalcRows, OrderList, FavList, VerifyForm, MapCard } from '@/components/widgets';

const BANNER = {
  winter: { art: 'ny-tree', title: 'Жаңы жылыңыз менен! С Новым годом!', text: 'Новогодние предложения на камеры, телефоны и аксессуары. Подберём подарок под любой бюджет.', btn: 'Подобрать подарок', fx: 'Снег' },
  spring: { art: 'season-spring', title: 'Жаз келди!', text: 'Весенние предложения на камеры, телефоны и аксессуары.', btn: 'Подобрать телефон', fx: 'Лепестки' },
  summer: { art: 'season-summer', title: 'Жайыңыз жакшы өтсүн!', text: 'Летние предложения на камеры, телефоны и аксессуары.', btn: 'Подобрать телефон', fx: 'Пузырьки' },
  autumn: { art: 'season-autumn', title: 'Алтын күз!', text: 'Осенние предложения на камеры, телефоны и аксессуары.', btn: 'Подобрать телефон', fx: 'Листья' },
};

export default function NewYear() {
  const season = useSeason();
  // eslint-disable-next-line no-unused-vars
  const { S, A, t } = useApp();
  const b = BANNER[season];
  if (!b) return null;
  return (<><section style={{"paddingTop":"6px"}}><div className="wrap"><div className={"ny ny-"+season}><div><h2>{t(b.title)}</h2><p>{t(b.text)}</p><div className="cta"><a className="btn gr" href="#catalog">{t("Смотреть предложения")}</a><a className="btn g" href="#phones">{t(b.btn)}</a></div></div><div className="ny-scene" aria-hidden="true">{season==='summer'
    ? <img className="ny-pool" src={img(b.art)} alt="" width="720" height="900"/>
    : <><img className="ny-fir side l" src={img(b.art)} alt=""/><img className="ny-fir side r" src={img(b.art)} alt=""/><img className="ny-fir main" src={img(b.art)} alt="" width="720" height="900"/></>}{['hik-cube','dahua-bullet','webcam'].map((n,k)=><span className={'ny-orb o'+k} key={n}><img src={img(n)} alt=""/></span>)}</div><button className="snowtog" id="snowTog" onClick={A.toggleSnow}><><Icon n="snowflake" className="i" style={{width:15,height:15}}/><span>{t(b.fx+(S.snowOn?": вкл":": выкл"))}</span></></button></div></div></section></>);
}
