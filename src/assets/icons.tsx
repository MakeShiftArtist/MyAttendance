import { JSX } from "solid-js";

export function NewItemIcon() {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			width="24"
			height="24"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
			class="w-4 h-4 mr-2"
		>
			<path d="M5 12h14"></path>
			<path d="M12 5v14"></path>
		</svg>
	);
}

export function EditItemIcon() {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			width="24"
			height="24"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
			class="w-4 h-4"
		>
			<path d="M4 13.5V4a2 2 0 0 1 2-2h8.5L20 7.5V20a2 2 0 0 1-2 2h-5.5"></path>
			<polyline points="14 2 14 8 20 8"></polyline>
			<path d="M10.42 12.61a2.1 2.1 0 1 1 2.97 2.97L7.95 21 4 22l.99-3.95 5.43-5.44Z"></path>
		</svg>
	);
}

export function DeleteItemIcon() {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			width="24"
			height="24"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
			class="w-4 h-4"
		>
			<path d="M3 6h18"></path>
			<path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
			<path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
		</svg>
	);
}

export function DefaultProfilePictureIcon(props: JSX.IntrinsicElements["svg"]) {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 32 32"
			{...props}
			class={
				"size-[clamp(2rem,5vw,4.5rem)] fill-accent-300 hover:border-spacing-6 hover:border hover:rounded-full hover:fill-accent-400 hover:border-primary-100"
			}
		>
			<title>ProfileIcon</title>
			<circle cx="16" cy="16" r="16" fill="" />
			<path
				d="M12.73 13.1a3.271 3.271 0 1 1 3.27 3.2 3.237 3.237 0 0 1-3.27-3.2zm-2.73 9.069h1.088a4.91 4.91 0 0 1 9.818 0h1.094a5.884 5.884 0 0 0-3.738-5.434 4.238 4.238 0 0 0 2.1-3.635 4.366 4.366 0 0 0-8.73 0 4.238 4.238 0 0 0 2.1 3.635 5.878 5.878 0 0 0-3.732 5.434z"
				fill="#eee"
			/>
			<path fill="none" d="M0 0h32v32h-32z" />
		</svg>
	);
}

export function HamburgerMenu() {
	return (
		<svg
			class="w-5 h-5"
			aria-hidden="true"
			xmlns="http://www.w3.org/2000/svg"
			fill="none"
			viewBox="0 0 17 14"
		>
			<path
				stroke="currentColor"
				stroke-linecap="round"
				stroke-linejoin="round"
				stroke-width="2"
				d="M1 1h15M1 7h15M1 13h15"
			/>
		</svg>
	);
}

export function Favicon() {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			version="1.1"
			width="128"
			height="128"
			viewBox="0 0 128 128"
		>
			<g transform="matrix(0.8046875,0,0,0.8046875,12.59802141085381,7.556766570723681)">
				<svg
					viewBox="0 0 86 95"
					data-background-color="#ffffff"
					preserveAspectRatio="xMidYMid meet"
					height="141"
					width="128"
					xmlns="http://www.w3.org/2000/svg"
				>
					<g
						id="tight-bounds"
						transform="matrix(1,0,0,1,-0.08184311974201819,-0.24049999999999727)"
					>
						<svg
							viewBox="0 0 86.16368623948405 95.481"
							height="95.481"
							width="86.16368623948405"
						>
							<g>
								<svg
									viewBox="0 0 86.16368623948405 95.481"
									height="95.481"
									width="86.16368623948405"
								>
									<g>
										<svg
											viewBox="0 0 86.16368623948405 95.481"
											height="95.481"
											width="86.16368623948405"
										>
											<g id="textblocktransform">
												<svg
													viewBox="0 0 86.16368623948405 95.481"
													height="95.481"
													width="86.16368623948405"
													id="textblock"
												>
													<g>
														<svg
															viewBox="0 0 86.16368623948405 95.481"
															height="95.481"
															width="86.16368623948405"
														>
															<g>
																<svg
																	viewBox="0 0 86.16368623948405 95.481"
																	height="95.481"
																	width="86.16368623948405"
																>
																	<g>
																		<svg
																			xmlns="http://www.w3.org/2000/svg"
																			version="1.1"
																			x="0"
																			y="0"
																			viewBox="3.308102034998465 0.206 57.38289796500154 63.587999999999994"
																			enable-background="new 0 0 64 64"
																			height="95.481"
																			width="86.16368623948405"
																			class="icon-icon-0"
																			data-fill-palette-color="accent"
																			id="icon-0"
																		>
																			<g
																				fill="#3994f6"
																				data-fill-palette-color="accent"
																			>
																				<path
																					d="M32.213 30.931C33.526 32.673 45.156 28.731 45.156 16.567A7.2 7.2 0 0 0 37.957 9.368 7.18 7.18 0 0 0 32.213 12.24 7.18 7.18 0 0 0 26.47 9.368 7.2 7.2 0 0 0 19.271 16.567C19.271 30.543 30.899 32.672 32.213 30.931"
																					fill="#3994f6"
																					data-fill-palette-color="accent"
																				></path>
																				<path
																					d="M31.572 10.592L32.853 10.895C32.913 10.643 34.253 4.687 28.889 0.206L28.046 1.216C32.769 5.162 31.624 10.372 31.572 10.592"
																					fill="#3994f6"
																					data-fill-palette-color="accent"
																				></path>
																				<path
																					d="M45.356 2.743C34.749-3.376 32.955 3.763 32.955 3.763 38.258 9.636 45.356 2.743 45.356 2.743"
																					fill="#3994f6"
																					data-fill-palette-color="accent"
																				></path>
																				<path
																					d="M58.116 37.004C58.24 34.679 58.112 31.795 58.013 30.155L60.691 27.477 45.663 21.966A15.9 15.9 0 0 1 41.43 28.739C38.62 31.405 35.368 32.599 33.392 32.599 32.931 32.599 32.551 32.535 32.239 32.433 31.761 32.627 31.178 32.726 30.505 32.726 27.543 32.726 22.319 30.642 19.629 24.893L4.997 39.526S3.227 40.622 3.311 44.584C3.396 48.542 7.609 50.903 7.609 50.903L36.343 63.794 60.523 39.61C61.075 37.48 58.451 37.049 58.116 37.004M9.294 48.206S6.176 47.448 6.345 44.076C6.463 41.715 8.282 41.297 8.282 41.297L34.698 52.451 34.922 59.93zM56.981 38.099L35.945 59.137 35.742 52.428 57.018 31.15C57.118 33.168 57.202 36.12 56.981 38.099"
																					fill="#3994f6"
																					data-fill-palette-color="accent"
																				></path>
																			</g>
																		</svg>
																	</g>
																</svg>
															</g>
														</svg>
													</g>
												</svg>
											</g>
										</svg>
									</g>
									<g></g>
								</svg>
							</g>
							<defs></defs>
						</svg>
						<rect
							width="86.16368623948405"
							height="95.481"
							fill="none"
							stroke="none"
							visibility="hidden"
						></rect>
					</g>
				</svg>
			</g>
		</svg>
	);
}
