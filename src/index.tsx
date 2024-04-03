/* @refresh reload */
import { render } from "solid-js/web";

import "./styles.css";
import App from "./routes/App";
import { SupabaseProvider } from "./hooks/useSupabase";
import { createClient } from "@supabase/supabase-js";

// console.log(import.meta.env);
export const client = createClient(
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
