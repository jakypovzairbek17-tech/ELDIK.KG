import { createSlice } from '@reduxjs/toolkit';
import { LS } from '@/lib/util.js';

/** Cart: { [key]: quantity }. A key is a product SKU or 'ph:<model>' for phones. */
const clamp = (v) => Math.max(1, Math.min(999, v));

const cartSlice = createSlice({
  name: 'cart',
  initialState: () => LS.get('eldik-cart', {}),
  reducers: {
    toggle: (s, { payload: k }) => { if (s[k]) delete s[k]; else s[k] = 1; },
    remove: (s, { payload: k }) => { delete s[k]; },
    setQty: (s, { payload: { key, qty } }) => { if (s[key]) s[key] = clamp(qty); },
    change: (s, { payload: { key, delta } }) => {
      s[key] = (s[key] || 0) + delta;
      if (s[key] < 1) delete s[key]; else s[key] = clamp(s[key]);
    },
    addMany: (s, { payload }) => { payload.forEach(([k, q]) => { s[k] = clamp((s[k] || 0) + (q || 1)); }); },
  },
});

export const cartActions = cartSlice.actions;
export default cartSlice.reducer;
