// import { Show, createSignal } from "solid-js";
import { Dashboard } from "./Splash";
import { LoginPage } from "./Login";
import { Router, Route } from "@solidjs/router";
import { SignUpPage } from "./SignUp";
import { NotFoundPage } from "./NotFound";
import { useSupabase } from "solid-supabase";
import { AuthConfig, ThemeConfig } from "../state/config";
import { StudentsPage } from "./Students";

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
			<Route path="/" component={Dashboard} />
			<Route path="/students" component={StudentsPage} />
			<Route path="/login" component={LoginPage} />
			<Route path="/signup" component={SignUpPage} />
			<Route path="*404" component={NotFoundPage} />
		</Router>
	);
}

export default App;
