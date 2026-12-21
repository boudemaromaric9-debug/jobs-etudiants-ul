export const isSupabaseConfigured = Boolean(
  (import.meta.env.VITE_SUPABASE_URL || (typeof process !== "undefined" && process.env.SUPABASE_URL)) &&
  (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || (typeof process !== "undefined" && process.env.SUPABASE_PUBLISHABLE_KEY))
);
