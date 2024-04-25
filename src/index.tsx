/* @refresh reload */
import { render } from "solid-js/web";

import "./styles.css";
import App from "./routes/App";
import { SupabaseProvider } from "solid-supabase";
import { createClient } from "@supabase/supabase-js";
import { Database } from "./database/types";

// console.log(import.meta.env);
export const client = createClient<Database>(
	import.meta.env["VITE_SUPABASE_URL"]!,
	import.meta.env["VITE_SUPABASE_KEY"]!
);

render(
	() => (
		<SupabaseProvider client={client}>
			<App />
		</SupabaseProvider>
	),
	document.getElementById("root")!
);
