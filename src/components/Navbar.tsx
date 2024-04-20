import { A } from "@solidjs/router";
import { createResource } from "solid-js";
import { useSupabaseAuth } from "solid-supabase";
import { DefaultProfilePictureIcon, HamburgerMenu } from "../assets/icons";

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
				class="flex text-sm rounded-full md:me-0 lg:size-20"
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
				<DefaultProfilePictureIcon/>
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
					<ProfileMenuItem href="/profile" text="Profile" />
					<ProfileMenuItem href="/settings" text="Settings" />
					<ProfileMenuItem href="/logout" text="Log Out" />
				</ul>
			</div>
		</>
	);
}

function ProfileMenuItem(props: { href: string; text: string }) {
	return (
		<li class="mt-1">
			<A
				href={props.href}
				class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white"
			>
				{props.text}
			</A>
		</li>
	);
}

export function Navbar() {
	return (
		<div class="bg-background-100 m-0 text-text-950 text-center flex flex-col min-w-[370px] md:min-w-[780px]">
			<nav class="bg-secondary text-text">
				<div class="max-w-full flex flex-wrap items-center justify-between mx-auto p-4 min-w-60">
					<A
						href="/"
						class="flex items-center space-x-3 rtl:space-x-reverse"
					>
						<img
							src="src-tauri\icons\Square284x284Logo.png"
							class="size-8 lg:size-20 md:size-14 transition-all duration-300 ease-in-out"
							alt="MyAttendance Logo"
						/>
						<span class="self-center text-2xl md:text-4xl lg:text-6xl font-semibold whitespace-nowrap text-text transition-all duration-300 ease-in-out">
							MyAttendance
						</span>
					</A>
					<div class="flex items-center md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
						<button
							data-collapse-toggle="navbar-user"
							type="button"
							class="inline-flex items-center p-2 w-10 h-10 justify-center text-sm rounded-lg md:hidden hover:outline-none hover:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:focus:ring-gray-600"
							aria-controls="navbar-user"
							aria-expanded="false"
							onClick={() => {
								document
									.getElementById("navbar-user")
									?.classList.toggle("hidden");
							}}
						>
							<span class="sr-only">Open main menu</span>
							<HamburgerMenu />
						</button>
						<UserMenu />
					</div>
					<div
						class="items-center justify-between hidden w-full md:flex md:w-auto md:order-1"
						id="navbar-user"
					>
						<ul class="flex flex-col font-medium p-1 md:p-1 border rounded-lg md:space-x-4 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0">
							<NavMenuItem href="/" text="Home" />
							<NavMenuItem href="/attendance" text="Attendance" />
							<NavMenuItem href="/students" text="Students" />
						</ul>
					</div>
				</div>
			</nav>
		</div>
	);
}
function NavMenuItem(props: { href: string; text: string }) {
	return (
		<li>
			<A
				href={props.href}
				class="block py-2 px-3 text-white rounded md:bg-primary-700 md:p-2 hover:bg-primary-800 hover:text-text w-full"
			>
				{props.text}
			</A>
		</li>
	);
}
