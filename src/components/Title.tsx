import { JSX } from "solid-js";

export function Title(props: { children: JSX.Element }) {
	return <h1 class="text-2xl font-bold text-text mb-4">{props.children}</h1>;
}
