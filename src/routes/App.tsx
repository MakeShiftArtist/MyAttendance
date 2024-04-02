import { Show, createSignal } from "solid-js";
import Greeting from "./Greeting";
import { Login } from "./Login";

function App() {
	const [loggedIn, _setLoggedIn] = createSignal(false);

	return (
		<Show when={!loggedIn()} fallback={<Greeting />}>
			<div>{"Hello World"}</div>
			<Login />
			{"Not Logged In"}
		</Show>
	);
}

export default App;
