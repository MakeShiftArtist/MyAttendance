import { SupabaseClient, createClient } from "@supabase/supabase-js";
import { Component, JSX, createContext, useContext } from "solid-js";

interface Props {
	client: SupabaseClient;
	children?: JSX.Element;
}

export const SupabaseContext = createContext<SupabaseClient>(
	createClient(
		import.meta.env["VITE_SUPABASE_URL"]!,
		import.meta.env["VITE_SUPABASE_KEY"]!
	)
);

export const SupabaseProvider: Component<Props> = (props) => {
	return (
		<SupabaseContext.Provider value={props.client}>
			{props.children}
		</SupabaseContext.Provider>
	);
};

export function useSupabase() {
	return useContext(SupabaseContext);
}
