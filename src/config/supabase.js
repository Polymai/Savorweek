import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const url = 'https://pfnlebwkbhblytpvaokd.supabase.co';
const anonKey = 'sb_publishable_O8CemBWuZAjQDC6gSkNq9Q_wAmDtHiv';

export const supabase = createClient(url, anonKey);