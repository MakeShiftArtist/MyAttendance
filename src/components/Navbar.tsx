import { A } from "@solidjs/router";
import { createResource } from "solid-js";
import { useSupabaseAuth } from "solid-supabase";

export function Menu() {
	// <label class="hamburger">
	// 	<input type="checkbox" />
	// 	<svg viewBox="0 0 32 32">
	// 		<path
	// 			class="line line-top-bottom"
	// 			d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22"
	// 		></path>
	// 		<path class="line" d="M7 16 27 16"></path>
	// 	</svg>
	// </label>

	return (
		// Hamburger
		<label class="cursor-pointer absolute top-4 right-4">
			{/* // Hamburger Input */}
			<input type="checkbox" class="hidden peer" />
			<svg
				viewBox="0 0 32 32"
				class="h-[3em] transition-transform duration-[400ms] ease-in-out peer-checked:rotate-[-45deg] peer-checked:[stroke-dasharray:20_300] peer-checked:[stroke-dashoffset:-32.42]"
			>
				<path
					class="fill-none stroke-white [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:3] transition-stroke-array-offset duration-[400ms] ease-in-out [stroke-dasharray:12_63] peer-checked:rotate-[-45deg] peer-checked:[stroke-dasharray:20_300] peer-checked:[stroke-dashoffset:-32.42]"
					d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22"
				></path>
				<path
					class="fill-none stroke-white [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:3] transition-stroke-array-offset duration-[400ms] ease-in-out"
					d="M7 16 27 16"
				></path>
			</svg>
		</label>
	);
}

export function UserMenu() {
	const auth = useSupabaseAuth();
	const [email] = createResource(async () => {
		const user = await auth.getUser();
		if (user.data.user?.email) {
			return user.data.user.email;
		}
		return null;
	});

	return (
		<>
			<button
				type="button"
				class="flex text-sm bg-gray-700 rounded-full md:me-0 hover:ring-2 focus:ring-gray-300 dark:focus:ring-gray-600"
				id="user-menu-button"
				aria-expanded="false"
				data-dropdown-toggle="user-dropdown"
				data-dropdown-placement="bottom"
				onClick={() => {
					document
						.getElementById("user-dropdown")
						?.classList.toggle("hidden");
				}}
			>
				<span class="sr-only">Open user menu</span>
				<img
					class="w-8 h-8 rounded-full"
					src="src\assets\default-profile-pic.png"
					alt="user photo"
				/>
			</button>
			<div
				class="z-50 hidden my-4 text-base list-none bg-white divide-y divide-gray-100 rounded-lg shadow dark:bg-gray-700 dark:divide-gray-600 absolute right-4 top-12"
				id="user-dropdown"
			>
				<div class="px-4 py-3">
					<span class="block text-sm text-gray-900 dark:text-white">
						User Profile
					</span>
					<span class="block text-sm  text-gray-500 truncate dark:text-gray-400">
						{email() || "Not Logged In"}
					</span>
				</div>
				<ul class="py-2" aria-labelledby="user-menu-button ">
					<li>
						<A
							href="/profile"
							class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white"
						>
							Profile
						</A>
					</li>
					<li class="p-2 m-2">
						<A
							href="/settings"
							class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white"
						>
							Settings
						</A>
					</li>
					<li>
						<A
							href="/login"
							class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white"
						>
							Sign out
						</A>
					</li>
				</ul>
			</div>
		</>
	);
}

export function Navbar() {
	return (
		<div class="bg-background m-0 text-text text-center flex flex-col">
			<nav class="bg-secondary text-text">
				<div class="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
					<A
						href="/"
						class="flex items-center space-x-3 rtl:space-x-reverse"
					>
						<img
							src="src-tauri\icons\Square284x284Logo.png"
							class="h-8"
							alt="MyAttendance Logo"
						/>
						<span class="self-center text-2xl font-semibold whitespace-nowrap text-text">
							MyAttendance
						</span>
					</A>
					<div class="flex items-center md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
						<button
							data-collapse-toggle="navbar-user"
							type="button"
							class="inline-flex items-center p-2 w-10 h-10 justify-center text-sm rounded-lg md:hidden hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:focus:ring-gray-600"
							aria-controls="navbar-user"
							aria-expanded="false"
							onClick={() => {
								document
									.getElementById("navbar-user")
									?.classList.toggle("hidden");
							}}
						>
							<span class="sr-only">Open main menu</span>
							<svg
								class="w-5 h-5"
								aria-hidden="true"
								xmlns="http://www.w3.org/2000/svg"
								fill="none"
								viewBox="0 0 17 14"
							>
								<path
									stroke="currentColor"
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M1 1h15M1 7h15M1 13h15"
								/>
							</svg>
						</button>
						<UserMenu />
					</div>
					<div
						class="items-center justify-between hidden w-full md:flex md:w-auto md:order-1"
						id="navbar-user"
					>
						<ul class="flex flex-col font-medium p-4 md:p-0 mt-4 border rounded-lg md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0">
							<li>
								<A
									href="/"
									class="block py-2 px-3 text-white rounded md:bg-transparent md:p-2 hover:bg-primary hover:text-text"
									aria-current="page"
								>
									Home
								</A>
							</li>
							<li>
								<A
									href="/attendance"
									class="block py-2 px-3 text-white rounded md:bg-transparent md:p-2 hover:bg-primary hover:text-text"
								>
									Attendance
								</A>
							</li>
							<li>
								<A
									href="/students"
									class="block py-2 px-3 text-white rounded md:bg-transparent md:p-2 hover:bg-primary hover:text-text"
								>
									Students
								</A>
							</li>
						</ul>
					</div>
				</div>
			</nav>
		</div>
	);
}
