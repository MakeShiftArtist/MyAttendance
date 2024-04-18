import { Navbar } from "../components/Navbar";
import { NewItemIcon } from "../svgs/icons";

export function StudentsPage() {
	return (
		<>
			<Navbar />
			<div class="flex flex-col w-full h-full bg-background text-text">
				<main class="flex min-h-[calc(100vh_-_theme(spacing.16))] flex-1 flex-col gap-4 p-4 md:gap-8 md:p-10">
					<div class="flex items-center justify-between">
						<h1 class="text-2xl font-bold">Students</h1>
						<button class="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-9 rounded-md px-3">
							<NewItemIcon />
							Add Student
						</button>
					</div>
					<div class="border shadow-sm rounded-lg">
						<div class="relative w-full overflow-auto">
							<table class="w-full caption-bottom text-sm">
								<thead class="[&amp;_tr]:border-b">
									<tr class="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
										<th class="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0">
											Name
										</th>
										<th class="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0">
											Email
										</th>
										<th class="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0">
											Grade
										</th>
										<th class="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0">
											Class
										</th>
										<th class="h-12 px-4 align-middle font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-right">
											Actions
										</th>
									</tr>
								</thead>
								<tbody class="[&amp;_tr:last-child]:border-0">
									<tr class="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
										<td class="p-4 align-middle [&amp;:has([role=checkbox])]:pr-0 font-medium">
											John Doe
										</td>
										<td class="p-4 align-middle [&amp;:has([role=checkbox])]:pr-0">
											john@example.com
										</td>
										<td class="p-4 align-middle [&amp;:has([role=checkbox])]:pr-0">
											A
										</td>
										<td class="p-4 align-middle [&amp;:has([role=checkbox])]:pr-0">
											Math 101
										</td>
										<td class="p-4 align-middle [&amp;:has([role=checkbox])]:pr-0 text-right">
											<button class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-10 w-10">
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
												<span class="sr-only">
													Edit
												</span>
											</button>
											<button class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-10 w-10">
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
												<span class="sr-only">
													Delete
												</span>
											</button>
										</td>
									</tr>
									<tr class="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
										<td class="p-4 align-middle [&amp;:has([role=checkbox])]:pr-0 font-medium">
											Jane Smith
										</td>
										<td class="p-4 align-middle [&amp;:has([role=checkbox])]:pr-0">
											jane@example.com
										</td>
										<td class="p-4 align-middle [&amp;:has([role=checkbox])]:pr-0">
											B+
										</td>
										<td class="p-4 align-middle [&amp;:has([role=checkbox])]:pr-0">
											English 201
										</td>
										<td class="p-4 align-middle [&amp;:has([role=checkbox])]:pr-0 text-right">
											<button class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-10 w-10">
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
												<span class="sr-only">
													Edit
												</span>
											</button>
											<button class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-10 w-10">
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
												<span class="sr-only">
													Delete
												</span>
											</button>
										</td>
									</tr>
								</tbody>
							</table>
						</div>
					</div>
				</main>
			</div>
		</>
	);
}
