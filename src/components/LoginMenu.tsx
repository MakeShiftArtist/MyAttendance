import { useSupabase } from "../hooks/useSupabase.tsx";
import Card from "./Card.tsx";
import { createResource, createSignal } from "solid-js";

const tryLogin = async (data: { email: string; password: string }) => {
	let res = await useSupabase().auth.signInWithPassword({
		email: data.email,
		password: data.password,
	});
	return res;
};

function LoginMenu() {
	const [email, setEmail] = createSignal("");
	const [password, setPassword] = createSignal("");

	return (
		<Card>
			<form
				onSubmit={async (e) => {
					e.preventDefault();

					let form = { email: email(), password: password() };

					const [data] = createResource(form, tryLogin);

					let response = data();
					if (response?.error) {
						let error = response.error;
						console.log(error.message);
						console.log(error.name);
					} else if (response?.data) {
						let session = response.data.session;
						let expires_at = session.expires_at;
						let refresh_token = session.refresh_token;
						let access_token = session.access_token;
						localStorage.setItem("user_token", access_token);
						localStorage.setItem("refresh_token", refresh_token);
						localStorage.setItem("expires_at", `${expires_at}`); // in seconds (expires_in);
					}
				}}
				class="bg-blue-500"
			>
				<label for="email">
					Email
					<br />
				</label>
				<input
					type="email"
					name="email"
					placeholder="your@email.com"
					value={email()}
					onInput={(e) => setEmail(e.currentTarget.value)}
				/>
				<br></br>
				<label for="password">
					Password
					<br />
				</label>
				<input
					type="password"
					name="password"
					placeholder="password"
					value={password()}
					onInput={(e) => setPassword(e.currentTarget.value)}
				/>
				<br></br>
				<button type="submit">Login</button>
			</form>
		</Card>
	);
}

export default LoginMenu;
