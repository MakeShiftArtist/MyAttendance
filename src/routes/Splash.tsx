// import { ToggleSwitch } from "../components/ToggleSwitch";
import { A } from "@solidjs/router";
import { Menu } from "../components/Navbar";

export function SplashScreen() {
	return (
		<div class="bg-background h-[100vh] m-0 text-white text-center">
			<title>Splash</title>
			<h1 class="text-4xl text-primary">Splash</h1>
			<Menu />
			<A href="/login">Login</A>
			<br />
			<A href="/signup">Sign Up</A>
			<br />
			<A class="text-white hover:underline" href="not-found">
				Not Found
			</A>
		</div>
	);
}
