// import { Show, createSignal } from "solid-js";
import { SplashScreen } from "./Splash";
import { Login } from "./Login";
import { Router, Route } from "@solidjs/router";
import { SignUp } from "./SignUp";
import { NotFound } from "./NotFound";
import { useSupabase } from "solid-supabase";
import { AuthConfig, ThemeConfig } from "../state/config";

function App() {
	// Set themes
	const root = document.getElementById("root")!;
	const currentTheme = ThemeConfig.getTheme();
	root.classList.add(currentTheme);

	const supabase = useSupabase();
	const { access_token, refresh_token } = AuthConfig.getSession();

	if (access_token && refresh_token) {
		supabase.auth.setSession({
			access_token,
			refresh_token,
		});
	}

	supabase.auth.onAuthStateChange((event, session) => {
		console.log("onAuthStateChange", event, session);

		if (session) {
			AuthConfig.setSession(session);
		}

		if (event === "SIGNED_OUT") {
			AuthConfig.clearSession();
		}
	});

	return (
		<Router>
			<Route path="/" component={SplashScreen} />
			<Route path="/login" component={Login} />
			<Route path="/signup" component={SignUp} />
			<Route path="*404" component={NotFound} />
		</Router>
	);
}

export default App;
