import { JSX } from "solid-js/jsx-runtime";

function Card(props: { children: JSX.Element }) {
	return (
		<div class="bg-background-700 dark:bg-background-200 rounded-lg p-4 shadow-background-300 shadow-md min-w-fit">
			{props.children}
		</div>
	);
}

export default Card;
