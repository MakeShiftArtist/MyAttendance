import { Session } from "@supabase/supabase-js";

export class AuthConfig {
	public static setSession(session: Session) {
		localStorage.setItem("access_token", session.access_token);
		localStorage.setItem("refresh_token", session.refresh_token);
	}

	public static getSession() {
		return {
			access_token: localStorage.getItem("access_token"),
			refresh_token: localStorage.getItem("refresh_token"),
		};
	}

	public static clearSession() {
		localStorage.removeItem("access_token");
		localStorage.removeItem("refresh_token");
	}
}

type ColorTheme = "light" | "dark";

export class ThemeConfig {
	public static readonly DEFAULT: ColorTheme = "dark";

	public static setTheme(theme: ColorTheme) {
		localStorage.setItem("theme", theme);
	}

	public static getTheme(): ColorTheme {
		return (
			(localStorage.getItem("theme") as ColorTheme) ?? ThemeConfig.DEFAULT
		);
	}
}
