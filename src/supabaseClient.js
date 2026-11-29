import { createClient } from "@supabase/supabase-js";

// The anon key is public by design. It is only safe because Row Level Security
// is enabled on every table (see supabase-setup.sql). Never put the
// service_role key in front-end code.
const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL ?? "https://iprlbkddmgolrnkhqwrh.supabase.co";
const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY ??
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlwcmxia2RkbWdvbHJua2hxd3JoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDU4MDA1ODIsImV4cCI6MjA2MTM3NjU4Mn0.x5ueV-3t0uzsS9ifzQRO9m8dT5Iv8OF2qu0_n3M-Dwk";

// The one email address allowed to administer the site. It is not a secret,
// the real protection is the RLS policies + Supabase Auth password.
export const ADMIN_EMAIL =
  import.meta.env.VITE_ADMIN_EMAIL ?? "shabaanammar597@gmail.com";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
