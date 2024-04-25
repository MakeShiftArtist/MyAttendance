import { createSignal } from "solid-js";
import { useSupabaseAuth } from "solid-supabase";
import { TextInput } from "../components/TextInput";
import Card from "../components/Card";
import { Title } from "../components/Title";
import { Button } from "../components/Buttons";
import { useNavigate } from "@solidjs/router";

export function SignUpPage() {
	const [email, setEmail] = createSignal("");
	const [password, setPassword] = createSignal("");
	const [confirmPassword, setConfirmPassword] = createSignal("");
	const navigate = useNavigate();

	const auth = useSupabaseAuth();

	return (
		<div class="bg-background-100 text-text">
			<Card>
				<Title>Sign Up</Title>
				<form
					class="flex flex-col"
					onSubmit={async (e) => {
						e.preventDefault();
						let res = await auth.signUp({
							email: email(),
							password: password(),
						});

						if (res.error) {
							console.error(JSON.stringify(res.error, null, 2));
							alert(res.error.message);
						} else if (res.data) {
							const session = res.data.session;
							if (session) {
								localStorage.setItem(
									"access_token",
									session.access_token
								);
								localStorage.setItem(
									"refresh_token",
									session.refresh_token
								);
							} else {
								navigate("/login");
							}
						}
					}}
				>
					<label for="email">Email</label>
					<TextInput
						type="email"
						name="email"
						id="email"
						value={email()}
						placeholder="your@email.com"
						onInput={(e) => setEmail(e.currentTarget.value)}
					/>
					<label for="password">Password</label>
					<TextInput
						type="password"
						name="password"
						id="password"
						value={password()}
						placeholder="your password"
						onInput={(e) => setPassword(e.currentTarget.value)}
					/>
					<TextInput
						type="password"
						name="confirm-password"
						id="confirm-password"
						value={confirmPassword()}
						placeholder="your password"
						onInput={(e) =>
							setConfirmPassword(e.currentTarget.value)
						}
					/>
					<Button type="submit">Sign Up</Button>
				</form>
				<br />
				{"Already have an account? "}
				<a href="/login" class="underline text-white">
					Login here
				</a>
			</Card>
		</div>
	);
}

export default SignUpPage;
