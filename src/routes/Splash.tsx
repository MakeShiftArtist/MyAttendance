import { Navbar } from "../components/Navbar";
// import { NavBar } from "../components/Navbar";

export function SplashScreen() {
	return (
		<div class="bg-background h-[100vh] m-0 text-white text-center flex flex-col">
			<Navbar />
			Shouldn't move!
		</div>
	);
}
