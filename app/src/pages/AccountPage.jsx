import AccountView from '@/components/panels/AccountView.jsx';
import CartPanel from '@/components/panels/CartPanel.jsx';

/** /account/:view — customer cabinet (profile, orders, favourites, delivery…). */
export default function AccountPage() {
  return (
    <>
      <AccountView />
      <CartPanel />
    </>
  );
}
