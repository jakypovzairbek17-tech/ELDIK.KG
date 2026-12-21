import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Chrome from '@/components/layout/Chrome.jsx';
import Header from '@/components/layout/Header.jsx';
import Footer from '@/components/layout/Footer.jsx';
import Hero from '@/components/sections/Hero.jsx';
import Benefits from '@/components/sections/Benefits.jsx';
import Delivery from '@/components/sections/Delivery.jsx';
import NewYear from '@/components/sections/NewYear.jsx';
import Brands from '@/components/sections/Brands.jsx';
import Catalog from '@/components/sections/Catalog.jsx';
import Phones from '@/components/sections/Phones.jsx';
import Categories from '@/components/sections/Categories.jsx';
import Accessories from '@/components/sections/Accessories.jsx';
import Sell from '@/components/sections/Sell.jsx';
import Solutions from '@/components/sections/Solutions.jsx';
import News from '@/components/sections/News.jsx';
import Faq from '@/components/sections/Faq.jsx';
import Address from '@/components/sections/Address.jsx';
import Consult from '@/components/sections/Consult.jsx';
import CartPanel from '@/components/panels/CartPanel.jsx';
import CalcPanel from '@/components/panels/CalcPanel.jsx';
import InfoPanel from '@/components/panels/InfoPanel.jsx';
import AccPanel from '@/components/panels/AccPanel.jsx';

/** Store front: all sections of the landing page plus the slide-in panels. */
export default function HomePage() {
  const { state } = useLocation();
  useEffect(() => {
    if (!state?.scroll) return;
    const id = state.scroll;
    const tm = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 120);
    return () => clearTimeout(tm);
  }, [state]);
  useEffect(() => { document.title = 'ELDIK KG — камеры видеонаблюдения, сигнализации и телефоны в Оше и Кыргызстане | ELDIK.KG'; }, []);
  return (
    <>
      <Chrome />
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Delivery />
        <NewYear />
        <Brands />
        <Catalog />
        <Phones />
        <Categories />
        <Accessories />
        <Sell />
        <Solutions />
        <News />
        <Faq />
        <Address />
        <Consult />
      </main>
      <Footer />
      <CartPanel />
      <CalcPanel />
      <InfoPanel />
      <AccPanel />
    </>
  );
}
