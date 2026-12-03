import { createClient } from "@supabase/supabase-js";

// Server-only client using the public (anon/publishable) key; table access is limited by RLS.
export function getSupabase() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

export async function getWaitlistCount(): Promise<number | null> {
  const supabase = getSupabase();
  if (!supabase) return null;
  const { data, error } = await supabase.rpc("waitlist_count");
  if (error) {
    console.error("waitlist_count failed:", error.message);
    return null;
  }
  return Number(data);
}
