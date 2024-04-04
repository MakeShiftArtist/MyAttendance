import { SignInWithPasswordCredentials } from "@supabase/supabase-js";
import { useSupabase } from "../hooks/useSupabase.tsx";
import Card from "./Card.tsx";
import { createSignal } from "solid-js";
import { useNavigate } from "@solidjs/router";
import { TextInput } from "./TextInput.tsx";

function LoginMenu() {
	const [email, setEmail] = createSignal("");
	const [password, setPassword] = createSignal("");

	const SUBMIT = async (e: Event) => {
		e.preventDefault();

		let form: SignInWithPasswordCredentials = {
			email: email(),
			password: password(),
		};

		let res = await useSupabase().auth.signInWithPassword(form);

		if (res.error) {
			console.log(res.error);
			alert(res.error.message);
		} else if (res.data) {
			res.data.session?.access_token;
			alert("Sign Up Successful");
			let navigate = useNavigate();
			navigate("/");
		}
	};

	return (
		<Card>
			<h2 class="text-2xl font-bold text-gray-900 mb-4">Login</h2>
			<form onSubmit={SUBMIT} class="flex flex-col">
				<label for="email">
					Email
					<br />
				</label>
				<TextInput
					type="email"
					name="email"
					placeholder="your@email.com"
					onInput={(e) => setEmail(e.currentTarget.value)}
				/>
				<label for="password">
					Password
					<br />
				</label>
				<TextInput
					type="password"
					name="password"
					placeholder="Enter password"
					onInput={(e) => setPassword(e.currentTarget.value)}
				/>
				<label
					for="remember-me"
					class="text-sm text-gray-900 cursor-pointer"
				>
					<input type="checkbox" id="remember-me" class="mr-2" />
					Remember me
				</label>
				<br></br>
				<button type="submit">Login</button>
			</form>
		</Card>
	);
}

export default LoginMenu;
