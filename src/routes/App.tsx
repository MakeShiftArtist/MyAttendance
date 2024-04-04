// import { Show, createSignal } from "solid-js";
import { SplashScreen } from "./Splash";
import { Login } from "./Login";
import { Router, Route } from "@solidjs/router";
import { SignUp } from "./SignUp";
import { NotFound } from "./NotFound";

function App() {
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
