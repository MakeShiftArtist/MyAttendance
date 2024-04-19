export type ThemeColor = "light" | "dark";

export class Config {
	static getTheme(): ThemeColor {
		return (localStorage.getItem("theme") as ThemeColor) || "dark";
	}

	static setTheme(theme: ThemeColor) {
		localStorage.setItem("theme", theme);
	}
}
