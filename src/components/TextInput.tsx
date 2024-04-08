import { JSX } from "solid-js";

export function TextInput(props: JSX.IntrinsicElements["input"]) {
	return (
		<input
			class="bg-gray-100 text-gray-900 border-0 rounded-md p-2 mb-4 focus:bg-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-500 transition ease-in-out duration-150"
			{...props}
			type="password"
		></input>
	);
}
