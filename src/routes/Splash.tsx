// import { ToggleSwitch } from "../components/ToggleSwitch";
import { A } from "@solidjs/router";
import { Menu } from "../components/Navbar";

export function SplashScreen() {
	return (
		<div class="bg-background h-[100vh] m-0 text-white text-center flex flex-col">
			<h1 class="text-4xl text-primary hover:shadow-sm hover:shadow-white self-center cursor-default rounded-lg w-6/12">
				Dashboard
			</h1>
			<Menu />
			<A class="m-1 text-text hover:underline" href="/login">
				Login
			</A>
			<A class="m-1 text-text hover:underline" href="/signup">
				Sign Up
			</A>
			<A class="m-1 text-text hover:underline" href="not-found">
				Not Found
			</A>
		</div>
	);
}
