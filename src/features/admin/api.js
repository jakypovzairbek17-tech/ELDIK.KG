import { supabase } from '@/services/supabase.js';

/** Data access for the admin panel (Supabase; protected by admin-only RLS). */
export { supabase };

export const isAdmin = async () => !!(await supabase.rpc('is_admin')).data;

/** Shrink a picked photo to ≤1200px WebP before upload */
async function shrink(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = url; });
    const k = Math.min(1, 1200 / Math.max(img.width, img.height));
    const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return await new Promise((ok) => c.toBlob(ok, 'image/webp', 0.88));
  } finally { URL.revokeObjectURL(url); }
}
export async function upload(file) {
  const blob = await shrink(file);
  const path = 'u/' + Date.now() + '-' + Math.random().toString(36).slice(2, 7) + '.webp';
  const { error } = await supabase.storage.from('products').upload(path, blob, { contentType: 'image/webp', upsert: false });
  if (error) throw error;
  return supabase.storage.from('products').getPublicUrl(path).data.publicUrl;
}

