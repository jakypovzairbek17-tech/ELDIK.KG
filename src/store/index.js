import { configureStore } from '@reduxjs/toolkit';
import cart from './cartSlice.js';
import favorites from './favoritesSlice.js';
import catalog from './catalogSlice.js';
import { LS } from '@/lib/util.js';

export const store = configureStore({ reducer: { cart, favorites, catalog } });

/* keep the cart and favourites between visits */
let prev = store.getState();
store.subscribe(() => {
  const next = store.getState();
  if (next.cart !== prev.cart) LS.set('eldik-cart', next.cart);
  if (next.favorites !== prev.favorites) LS.set('eldik-fav', next.favorites);
  prev = next;
});
