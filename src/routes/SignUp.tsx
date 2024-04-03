export function SignUp() {
	return (
		<>
			<h1>Sign Up</h1>
			<form class="bg-blue-500">
				<label for="email">Email</label>
				<input type="email" name="email" id="email" />
				<label for="password">Password</label>
				<input type="password" name="password" id="password" />
				<button type="submit">Sign Up</button>
			</form>
			<a href="/login">Login</a>
		</>
	);
}
