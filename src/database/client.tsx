import { createClient } from "@supabase/supabase-js";
import { Database } from "./schema";

export const supbaseClient = createClient<Database>(
	import.meta.env["VITE_SUPABASE_URL"]!,
	import.meta.env["VITE_SUPABASE_KEY"]!
);

export const useSupabase = () => supbaseClient;

export const useSupabaseAuth = () => supbaseClient.auth;
