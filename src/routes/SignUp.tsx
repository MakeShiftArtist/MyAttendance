import { Match, Switch, createSignal } from "solid-js";
import { useSupabaseAuth } from "@client";
import { useNavigate } from "@solidjs/router";
import { HidePasswordIcon, ShowPasswordIcon } from "@/assets/icons";

export function SignUpPage() {
	const [email, setEmail] = createSignal("");
	const [password, setPassword] = createSignal("");
	const [confirmPassword, setConfirmPassword] = createSignal("");
	const [showPassword, setShowPassword] = createSignal(false);
	const navigate = useNavigate();

	const auth = useSupabaseAuth();

	return (
		<div class="bg-background-100 text-text flex justify-center mt-10">
			<div class="bg-background-700 dark:bg-background-200 rounded-lg p-4 shadow-background-300 shadow-md w-[clamp(200px,_50%,_600px)]">
				<h1 class="text-center text-3xl">Sign Up</h1>
				<form
					class="flex flex-col relative"
					onSubmit={async (e) => {
						e.preventDefault();
						if (password() !== confirmPassword()) {
							console.error(
								"Password does not match confirm password"
							);
							alert(
								"Passwords do not match. These are case sensative."
							);
							return;
						}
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
								navigate("/otp");
							}
						}
					}}
				>
					Email
					<input
						type="text"
						autocomplete="email"
						class="py-2 px-3 rounded-lg bg-background-400 placeholder:text-text-800"
						placeholder="your@email.com"
						value={email()}
						onChange={(e) => setEmail(e.currentTarget.value)}
					></input>
					Password
					<div class="flex items-center">
						<input
							type={showPassword() ? "text" : "password"}
							autocomplete="current-password"
							class="py-2 px-3 rounded-lg bg-background-400 placeholder:text-text-800 w-full"
							placeholder="password"
							value={password()}
							onChange={(e) => setPassword(e.currentTarget.value)}
						></input>
						<TogglePassword />
					</div>
					Confirm Password
					<div class="flex items-center">
						<input
							type={showPassword() ? "text" : "password"}
							autocomplete="current-password"
							class="py-2 px-3 rounded-lg bg-background-400 placeholder:text-text-800 w-full"
							placeholder="password"
							onChange={(e) =>
								setConfirmPassword(e.currentTarget.value)
							}
							value={confirmPassword()}
						></input>
						<TogglePassword />
					</div>
					<button
						type="submit"
						class="bg-primary-600 hover:bg-primary-700 rounded-md w-[clamp(10px,_50%,_300px)] h-[clamp(20px,_75%,_50px)] self-center my-5 py-2"
					>
						Sign Up
					</button>
				</form>
				{"Already have an account? "}
				<a href="/login" class="underline text-white">
					Login here
				</a>
			</div>
		</div>
	);

	function TogglePassword() {
		return (
			<button
				type="button"
				class="absolute end-0 p-2 rounded-e-md justify-center items-center"
				onClick={() => setShowPassword(!showPassword())}
			>
				<Switch>
					<Match when={showPassword()}>
						<ShowPasswordIcon size={24} color="white" />
					</Match>
					<Match when={!showPassword()}>
						<HidePasswordIcon size={24} color="white" />
					</Match>
				</Switch>
			</button>
		);
	}
}

export default SignUpPage;

export function PasswordForm() {
	const [password, setPassword] = createSignal("");
	const [showPassword, setShowPassword] = createSignal(false);
	return (
		<div class="max-w-sm">
			<label class="block text-xl mb-2 text-text-950">Password</label>
			<div class="relative">
				<input
					type={showPassword() ? "text" : "password"}
					class="py-3 px-4 block w-full border-accent-500 rounded-lg text-sm disabled:opacity-50 disabled:pointer-events-none dark:bg-background-200 dark:placeholder-text-700"
					placeholder="Enter password"
					value={password()}
					onChange={(e) => setPassword(e.currentTarget.value)}
				/>
				<button
					type="button"
					class="absolute top-0 end-0 p-2 rounded-e-md justify-center items-center"
					onClick={() => setShowPassword(!showPassword())}
				>
					<Switch>
						<Match when={showPassword()}>
							<ShowPasswordIcon size={32} color="white" />
						</Match>
						<Match when={!showPassword()}>
							<HidePasswordIcon size={32} color="white" />
						</Match>
					</Switch>
				</button>
			</div>
		</div>
	);
}
