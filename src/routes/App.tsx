import { Router, Route } from "@solidjs/router";
import { useSupabase } from "@client";
import { Config } from "../state/config";
import { Navbar } from "@components/Navbar";
import { Component, lazy } from "solid-js";

const Dashboard = lazy(() => import("./Dashboard"));
const SignUpPage = lazy(() => import("./SignUp"));
const LoginPage = lazy(() => import("./Login"));
const NotFoundPage = lazy(() => import("./NotFound"));
const StudentsPage = lazy(() => import("./Students"));
const AttendancePage = lazy(() => import("./Attendance"));
const LogoutPage = lazy(() => import("./Logout"));
const OTPPage = lazy(() => import("./OTP"));

const Layout = (Page: Component) => {
	return () => (
		<>
			<header>
				<Navbar />
			</header>
			<Page />
		</>
	);
};

function App() {
	// Set themes
	const currentTheme = Config.getTheme();
	document.documentElement.classList.add(currentTheme);

	const supabase = useSupabase();

	const access_token = localStorage.getItem("access_token");
	const refresh_token = localStorage.getItem("refresh_token");

	if (access_token && refresh_token) {
		supabase.auth.setSession({
			access_token,
			refresh_token,
		});
	}
	supabase.auth.onAuthStateChange((event, session) => {
		console.log("onAuthStateChange", event, session);
	});

	return (
		<Router>
			<Route path="/" component={Layout(Dashboard)} />
			<Route path="/students" component={Layout(StudentsPage)} />
			<Route path="/login" component={LoginPage} />
			<Route path="/signup" component={SignUpPage} />
			<Route path="/login" component={Layout(LogoutPage)} />
			<Route path="/otp" component={OTPPage} />
			<Route path="/attendance" component={Layout(AttendancePage)} />
			<Route path="*404" component={Layout(NotFoundPage)} />
		</Router>
	);
}

export default App;
