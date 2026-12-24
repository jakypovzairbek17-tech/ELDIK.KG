import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import PhoneInput from '@/components/ui/PhoneInput.jsx';
import Snow from '@/components/ui/Snow.jsx';
import { img } from '@/data/images.js';
import { wa } from '@/lib/util.js';
import { R, heroPhone } from '@/lib/renders.js';
import { heroCam, heroAlarm, heroAcademy, heroPhones, promoRouter, promoKit } from '@/lib/heroArt.js';
import { GIS_URL } from '@/constants.js';
import { LangSwitch, NavLinks, MegaNav, MegaPan, Dots, ProdTabs, ProductList, PhoneCards, BrandTabs, KindTabs, ModelList, BudgetChips, CatList, NewsList, CartItems, CartTotal, CalcRows, OrderList, FavList, VerifyForm, MapCard } from '@/components/widgets';

export default function NewYear() {
  // eslint-disable-next-line no-unused-vars
  const { S, A, t } = useApp();
  return (<><section style={{"paddingTop":"6px"}}><div className="wrap"><div className="ny"><div><h2>{t("Жаңы жылыңыз менен! С Новым годом!")}</h2><p>{t("Новогодние предложения на камеры, телефоны и аксессуары. Подберём подарок под любой бюджет.")}</p><div className="cta"><a className="btn gr" href="#catalog">{t("Смотреть предложения")}</a><a className="btn g" href="#phones">{t("Подобрать подарок")}</a></div></div><div className="ny-scene" aria-hidden="true"><img className="ny-fir side l" src={img('ny-tree')} alt=""/><img className="ny-fir side r" src={img('ny-tree')} alt=""/><img className="ny-fir main" src={img('ny-tree')} alt="" width="720" height="900"/>{['hik-cube','dahua-bullet','webcam'].map((n,k)=><span className={'ny-orb o'+k} key={n}><img src={img(n)} alt=""/></span>)}</div><button className="snowtog" id="snowTog" onClick={A.toggleSnow}><><Icon n="snowflake" className="i" style={{width:15,height:15}}/><span>{t(S.snowOn?"Снег: вкл":"Снег: выкл")}</span></></button></div></div></section></>);
}
