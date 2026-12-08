import { createClient } from "@supabase/supabase-js";

// Read-only, cookie-free client so blog pages can be statically generated.
// If you already export a public client elsewhere, import that instead.
export const supabasePublic = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  { auth: { persistSession: false, autoRefreshToken: false } }
);
