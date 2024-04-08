interface ToggleProps {
	off_icon: string;
	on_icon: string;
}

export function ToggleSwitch(props: ToggleProps) {
	return (
		<label class="relative inline-flex items-center cursor-pointer">
			<input type="checkbox" value="" class="sr-only peer" />
			<div
				class={`group peer ring-0 bg-primary dark:bg-background rounded-full outline-none duration-300 after:duration-300 w-24 h-12  shadow-md peer-checked:bg-emerald-500  peer-focus:outline-none  after:content-['${props.off_icon}']  after:rounded-full after:absolute after:bg-gray-50 after:outline-none after:h-10 after:w-10 after:top-1 after:left-1 after:-rotate-180 after:flex after:justify-center after:items-center peer-checked:after:translate-x-12 peer-checked:after:content-['${props.on_icon}'] peer-hover:after:scale-95 peer-checked:after:rotate-0`}
			></div>
		</label>
	);
}
