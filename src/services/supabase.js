import { createClient } from '@supabase/supabase-js';

export const SB_URL = import.meta.env.VITE_SUPABASE_URL || 'https://bqigkedqooytcrslsxea.supabase.co';
export const SB_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_OJqhWM4Mkbo1vcaeR2KS_g_KzufcgCf';

export const supabase = createClient(SB_URL, SB_KEY);
