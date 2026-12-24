import { useSyncExternalStore } from 'react';
import { supabase } from '@/services/supabase.js';

/** The season decoration chosen by the admin; the last one seen is cached so the page does not flash. */
export const SEASONS = ['winter', 'spring', 'summer', 'autumn', 'off'];
const KEY = 'eldik-season';
const read = () => { try { const v = localStorage.getItem(KEY); return SEASONS.includes(v) ? v : 'winter'; } catch { return 'winter'; } };
let current = read();
const subs = new Set();
const set = (v) => {
  if (!SEASONS.includes(v)) return;
  try { localStorage.setItem(KEY, v); if (v !== 'off') localStorage.setItem(KEY + '-last', v); } catch { /* private mode */ }
  if (v === current) return;
  current = v; subs.forEach((f) => f());
};
export const lastSeason = () => { try { const v = localStorage.getItem(KEY + '-last'); return SEASONS.includes(v) && v !== 'off' ? v : 'winter'; } catch { return 'winter'; } };
export const loadSeason = async () => { const { data } = await supabase.from('site_settings').select('season').maybeSingle(); if (data) set(data.season); };
export async function saveSeason(v) {
  const { data, error } = await supabase.from('site_settings').update({ season: v, updated_at: new Date().toISOString() }).eq('id', true).select('season');
  if (error) throw error;
  if (!data?.length) throw new Error('Уруксат жок');
  set(v);
}
let asked = false;
const subscribe = (f) => { subs.add(f); if (!asked) { asked = true; loadSeason(); } return () => subs.delete(f); };
export const useSeason = () => useSyncExternalStore(subscribe, () => current);
