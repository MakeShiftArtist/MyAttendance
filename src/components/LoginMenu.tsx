import { SignInWithPasswordCredentials } from "@supabase/supabase-js";
import { useSupabase } from "solid-supabase";
import Card from "./Card.tsx";
import { createSignal } from "solid-js";
import { useNavigate } from "@solidjs/router";
import { TextInput } from "./TextInput.tsx";
import { Title } from "./Title.tsx";
import { Button } from "./Button.tsx";

function LoginMenu() {
	const [email, setEmail] = createSignal("");
	const [password, setPassword] = createSignal("");
	const navigate = useNavigate();

	const SUBMIT = async (e: Event) => {
		e.preventDefault();

		let form: SignInWithPasswordCredentials = {
			email: email(),
			password: password(),
		};

		// localStorage.setItem("access_token", "foobar");
		// localStorage.setItem("refresh_token", "yinkies");
		// console.log("Sign Up Successful");
		// navigate("/");

		let res = await useSupabase().auth.signInWithPassword(form);

		if (res.error) {
			console.log(res.error);
			alert(res.error.message);
		} else if (res.data) {
			let session = res.data.session;
			localStorage.setItem("access_token", session.access_token);
			localStorage.setItem("refresh_token", session.refresh_token);

			console.log("Sign Up Successful");
			navigate("/");
		}
	};

	return (
		<Card color="bg-primary">
			<Title>Login</Title>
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
				<Button type="submit">Login</Button>
			</form>
			<br />
			{"Don't have an account? "}
			<a href="/signup" class="underline text-white">
				Signup here
			</a>
		</Card>
	);
}

export default LoginMenu;
