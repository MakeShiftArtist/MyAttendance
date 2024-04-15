export function Menu() {
	return (
		// Hamburger
		<label class="cursor-pointer">
			{/* // Hamburger Input */}
			<input type="checkbox" class="hidden checked:rotate-[-45deg]" />
			<svg
				viewBox="0 0 32 32"
				class="h-[3em] transition-transform duration-500 ease-in-out"
			>
				<path
					class="fill-none stroke-white [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:3]"
					d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22"
				></path>
				<path
					class="fill-none stroke-white stroke-linecap-round [stroke-width:3] [transition:stroke-dasharray_600ms_cubic-bezier(0.4,_0,_0.2,_1)] ease-in-out"
					d="M7 16 27 16"
				></path>
			</svg>
		</label>
	);
}
