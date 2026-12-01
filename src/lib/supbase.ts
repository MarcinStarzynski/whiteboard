import { createClient } from "@supabase/supabase-js";

export const supbase = createClient(
  import.meta.env.VITE_SUPBASE_URL,
  import.meta.env.VITE_SUPBASE_PUBLISHABLE_KEY
)