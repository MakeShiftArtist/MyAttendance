import { JSX } from "solid-js/jsx-runtime";

function Card(props: { children: JSX.Element }) {
	return (
		<div class="place-self-center justify-center place-items-center w-auto">
			{props.children}
		</div>
	);
}

export default Card;
