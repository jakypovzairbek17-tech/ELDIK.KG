import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { supabase } from '@/services/supabase.js';
import { addTranslations } from '@/lib/i18n.js';
import { P0, IPD, SMD, RDD } from '@/data/catalog.js';
import { R } from '@/lib/renders.js';

/** Loads products and phones from Supabase; the built-in data is the offline fallback. */
export const loadCatalog = createAsyncThunk('catalog/load', async () => {
  const [pr, ph] = await Promise.all([
    supabase.from('products').select('*').eq('active', true).order('sort'),
    supabase.from('phones').select('*').eq('active', true).order('brand').order('sort'),
  ]);
  if (pr.error || ph.error) throw new Error((pr.error || ph.error).message);
  const tr = {};
  const products = (pr.data || []).map((x) => {
    const name = x.i18n?.name;
    if (name) tr[x.name_ru] = [name.ru || x.name_ru, name.en || x.name_ru, name.ky || x.name_ru];
    else if (x.name_en || x.name_ky) tr[x.name_ru] = [x.name_ru, x.name_en || x.name_ru, x.name_ky || x.name_ru];
    return { n: x.name_ru, c: x.category, pr: x.price, old: x.old_price || 0, r: R[x.render] ? x.render : 'cube', s: x.in_stock ? 1 : 0, t: x.tag || '', a: x.sku, img: x.image_url || '', sub: x.sub || '', desc: x.description || '', specs: x.specs || '', i18n: x.i18n || null };
  });
  addTranslations(tr);
  let phones = null;
  if (ph.data?.length) {
    phones = { ip: [], sm: [], rd: [] };
    ph.data.forEach((x) => phones[x.brand]?.push([x.model, x.price_text, x.spec || '', x.kind, x.color, x.cam, x.tag || '', x.image_url || '', x.description || '', x.specs || '', x.i18n || null]));
  }
  return { products: products.length ? products : null, phones };
});

const catalogSlice = createSlice({
  name: 'catalog',
  initialState: { products: P0, phones: { ip: IPD, sm: SMD, rd: RDD }, status: 'loading' },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(loadCatalog.fulfilled, (s, { payload }) => {
      if (payload.products) s.products = payload.products;
      if (payload.phones) s.phones = payload.phones;
      s.status = 'ready';
    });
    b.addCase(loadCatalog.rejected, (s) => { s.status = 'offline'; });
  },
});

export default catalogSlice.reducer;
