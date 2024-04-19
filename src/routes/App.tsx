import { Router, Route } from "@solidjs/router";
import { useSupabase } from "solid-supabase";
import { Config } from "../state/config";
import { Navbar } from "../components/Navbar";
import { Component, lazy } from "solid-js";
import { LogoutPage } from "./Logout";

const Dashboard = lazy(() => import("./Dashboard"));
const SignUpPage = lazy(() => import("./SignUp"));
const LoginPage = lazy(() => import("./Login"));
const NotFoundPage = lazy(() => import("./NotFound"));
const StudentsPage = lazy(() => import("./Students"));

const Layout = (Page: Component) => {
	return (
		<>
			<Navbar />
			<Page />
		</>
	);
};

function App() {
	// Set themes
	const root = document.getElementById("root")!;
	const currentTheme = Config.getTheme();
	root.classList.add(currentTheme);

	const supabase = useSupabase();

	supabase.auth.onAuthStateChange((event, session) => {
		console.log("onAuthStateChange", event, session);
	});

	return (
		<Router>
			<Route path="/" component={() => Layout(Dashboard)} />
			<Route path="/students" component={() => Layout(StudentsPage)} />
			<Route path="/login" component={() => Layout(LoginPage)} />
			<Route path="/signup" component={() => Layout(SignUpPage)} />
			<Route path="/logout" component={() => Layout(LogoutPage)} />
			<Route path="*404" component={() => Layout(NotFoundPage)} />
		</Router>
	);
}

export default App;
