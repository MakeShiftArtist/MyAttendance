import { createSignal } from "solid-js";
import { useSupabase } from "../hooks/useSupabase";

export function SignUp() {
	const [email, setEmail] = createSignal("");
	const [password, setPassword] = createSignal("");
	return (
		<>
			<h1>Sign Up</h1>
			<form
				onSubmit={async (e) => {
					e.preventDefault();
					let res = await useSupabase().auth.signUp({
						email: email(),
						password: password(),
					});

					if (res.error) {
						console.log(res.error);
						alert(res.error.message);
					} else if (res.data) {
						res.data.session?.access_token &&
							alert("Sign Up Successful");
						window.location.href = "/";
					}
				}}
				class="bg-blue-500"
			>
				<label for="email">Email</label>
				<input
					type="email"
					name="email"
					id="email"
					value={email()}
					onInput={(e) => setEmail(e.currentTarget.value)}
				/>
				<label for="password">Password</label>
				<input
					type="password"
					name="password"
					id="password"
					value={password()}
					onInput={(e) => setPassword(e.currentTarget.value)}
				/>
				<button type="submit">Sign Up</button>
			</form>
			<a href="/login">Login</a>
		</>
	);
}
