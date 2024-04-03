// import { Show, createSignal } from "solid-js";
import { SplashScreen } from "./Splash";
import { Login } from "./Login";
import { Router, Route } from "@solidjs/Router";
import { SignUp } from "./SignUp";

function App() {
	return (
		<Router>
			<Route path="/" component={SplashScreen} />
			<Route path="/login" component={Login} />
			<Route path="/signup" component={SignUp} />
		</Router>
	);
}

export default App;
