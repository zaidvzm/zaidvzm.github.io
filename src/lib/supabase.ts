import { createClient } from '@supabase/supabase-js';
import { site } from '../data/site';

// null until you add your project URL and publishable key in site.ts
export const supabase =
  site.supabaseUrl && site.supabaseKey ? createClient(site.supabaseUrl, site.supabaseKey) : null;
