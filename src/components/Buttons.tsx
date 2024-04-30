import { DeleteItemIcon, EditItemIcon } from "@/assets/icons";
import { JSX } from "solid-js";

export function Button(props: JSX.IntrinsicElements["button"]) {
	return (
		<button
			class="bg-primary hover:bg-secondary-dark
			 text-white font-bold py-2 px-4 rounded self-center"
			{...props}
		/>
	);
}

export function PrimaryButton(props: JSX.IntrinsicElements["button"]) {
	return (
		<button
			class="bg-primary hover:bg-accent text-white font-bold py-2 px-4 rounded self-center"
			{...props}
		/>
	);
}

export function EditButton() {
	return (
		<button class="hover:bg-accent-400 inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-10 w-10">
			<EditItemIcon />
			<span class="sr-only">Edit</span>
		</button>
	);
}

export function DeleteButton() {
	return (
		<button class="hover:bg-red-500 inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-10 w-10">
			<DeleteItemIcon />
			<span class="sr-only">Delete</span>
		</button>
	);
}
