import { SignInWithPasswordCredentials } from "@supabase/supabase-js";
import { useSupabaseAuth } from "solid-supabase";
import Card from "../components/Card.tsx";
import { createSignal } from "solid-js";
import { useNavigate } from "@solidjs/router";
import { TextInput } from "../components/TextInput.tsx";
import { Title } from "../components/Title.tsx";
import { Button } from "../components/Buttons.tsx";

export function Login() {
	const [email, setEmail] = createSignal("");
	const [password, setPassword] = createSignal("");
	const navigate = useNavigate();

	const auth = useSupabaseAuth();

	const SUBMIT = async (e: Event) => {
		e.preventDefault();

		let form: SignInWithPasswordCredentials = {
			email: email(),
			password: password(),
		};

		let res = await auth.signInWithPassword(form);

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
		<div class="bg-background">
			<Card color="bg-accent">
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
		</div>
	);
}

export default Login;
