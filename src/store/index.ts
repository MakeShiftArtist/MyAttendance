import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL: string = "https://iorxacarqwboieehtkwf.supabase.co";
const SUPABASE_KEY: string = process.env.SUPABASE_KEY ?? "";
export const SUPABASE_CLIENT = createClient(SUPABASE_URL, SUPABASE_KEY);
