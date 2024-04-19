import { Menu } from "../components/Navbar";

export function NotFoundPage() {
	return (
		<div class="bg-background h-[100vh] m-0 text-white text-center flex flex-col">
			<Menu />
			<h1>404 - Not found</h1>
			<a href="/">Home</a>
		</div>
	);
}

export default NotFoundPage;
