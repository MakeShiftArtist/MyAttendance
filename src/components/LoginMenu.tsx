import Card from "./Card.tsx";

function LoginMenu() {
	return (
		<Card>
			<form class="bg-slate-900">
				<label>Email</label>
				<input type="email" name="email" placeholder="your@email.com" />
				<br></br>
				<label>Password</label>
				<input type="password" name="password" placeholder="password" />
				<br></br>
				<button type="submit">Login</button>
			</form>
		</Card>
	);
}

export default LoginMenu;
