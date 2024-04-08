import { JSX } from "solid-js/jsx-runtime";

function Card(props: { children: JSX.Element; color?: string }) {
	if (!props.color) {
		props.color = "bg-gray-100";
	}
	return (
		<div class="flex flex-col items-center justify-center h-screen">
			<div
				class={`${props.color} w-full max-w-md rounded-lg shadow-md p-6`}
			>
				{props.children}
			</div>
		</div>
	);
}

export default Card;
