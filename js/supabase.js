import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const SUPABASE_URL = "https://vjnkogpiujuyjtvvplsy.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_p0zo0N1tG7VyTtiDwbq8cQ_AGg5yVsM";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY,
);
