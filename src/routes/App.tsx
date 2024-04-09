// import { Show, createSignal } from "solid-js";
import { SplashScreen } from "./Splash";
import { Login } from "./Login";
import { Router, Route, useNavigate } from "@solidjs/router";
import { SignUp } from "./SignUp";
import { NotFound } from "./NotFound";
import { useSupabase } from "solid-supabase";

function App() {
	let root = document.getElementById("root")!;
	let currentTheme = localStorage.getItem("theme") ?? "dark";
	root.classList.add(currentTheme);
	let access = localStorage.getItem("access_token");
	let refresh = localStorage.getItem("refresh_token");

	if (access && refresh) {
		useSupabase().auth.setSession({
			access_token: access,
			refresh_token: refresh,
		});
	}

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
