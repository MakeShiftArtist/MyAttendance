import { JSX } from "solid-js";

export function Button(props: JSX.IntrinsicElements["button"]) {
	return (
		<button
			class="bg-secondary hover:bg-secondary-dark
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
