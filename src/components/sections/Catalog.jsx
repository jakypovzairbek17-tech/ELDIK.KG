import { Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext.jsx';
import Icon from '@/components/ui/Icon.jsx';
import PhoneInput from '@/components/ui/PhoneInput.jsx';
import Snow from '@/components/ui/Snow.jsx';
import { wa } from '@/lib/util.js';
import { R, heroPhone } from '@/lib/renders.js';
import { heroCam, heroAlarm, heroAcademy, heroPhones, promoRouter, promoKit } from '@/lib/heroArt.js';
import { GIS_URL } from '@/constants.js';
import { LangSwitch, NavLinks, MegaNav, MegaPan, Dots, ProdTabs, ProductList, PhoneCards, BrandTabs, KindTabs, ModelList, BudgetChips, CatList, NewsList, CartItems, CartTotal, CalcRows, OrderList, FavList, VerifyForm, MapCard } from '@/components/widgets';

export default function Catalog() {
  // eslint-disable-next-line no-unused-vars
  const { S, A, t } = useApp();
  return (<><section id="catalog"><div className="wrap"><div className="sh"><div style={{"display":"flex","gap":"18px","alignItems":"center","flexWrap":"wrap"}}><h2 id="recT">{t("Рекомендации")}</h2><div className="tabs" id="tabs"><ProdTabs/></div></div><div className="nb"><Link className="all-cat" to="/catalog">{t("Весь каталог")}<Icon n="arrow-right" className="i"/></Link><button id="pp" aria-label={t("Назад")} onClick={()=>A.scrollProds(-1)}><Icon n="chevron-left" className="i"/></button><button id="pn" aria-label={t("Вперёд")} onClick={()=>A.scrollProds(1)}><Icon n="chevron-right" className="i"/></button></div></div><div className="scroll" id="prods" ref={A.prodsRef}><ProductList/></div><div id="empty" style={{display:S.visibleCount?"none":"block"}}>{t("Ничего не найдено.")}{" "}<button className="lk" id="reset" onClick={A.resetFilters}>{t("Сбросить фильтры")}</button></div><p className="note">{t("Цены ориентировочные — уточняйте в WhatsApp.")}</p></div></section></>);
}
