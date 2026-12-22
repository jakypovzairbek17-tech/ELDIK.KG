import { createSlice } from '@reduxjs/toolkit';
import { LS } from '@/lib/util.js';

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: () => LS.get('eldik-fav', []).filter((x) => typeof x === 'string'),
  reducers: {
    toggle: (s, { payload: k }) => (s.includes(k) ? s.filter((x) => x !== k) : [...s, k]),
  },
});

export const favoritesActions = favoritesSlice.actions;
export default favoritesSlice.reducer;
