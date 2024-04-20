import { DeleteItemIcon, EditItemIcon, NewItemIcon } from "../assets/icons";

export function StudentsPage() {
	return (
		<>
			<div class="flex flex-col w-full h-full bg-background-100 text-text-950">
				<main class="flex min-h-[calc(100vh_-_theme(spacing.16))] flex-1 flex-col gap-4 p-4 md:gap-8 md:p-10">
					<div class="flex items-center justify-between">
						<h1 class="text-2xl font-bold md:text-3xl lg:text-4xl">Students</h1>
						<button class="bg-primary-300 hover:bg-primary-400 inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-9 rounded-md px-3">
							<NewItemIcon />
							Add Student
						</button>
					</div>
					<div class="border-2 shadow-sm rounded-lg border-primary-800 bg-background-300">
						<div class="relative w-full overflow-auto">
							<table class="w-full caption-bottom text-sm">
								<thead class="[&amp;_tr]:border-b">
									<tr class="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
										<th class="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-lg">
											Name
										</th>
										<th class="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-lg">
											Email
										</th>
										<th class="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-lg">
											Grade
										</th>
										<th class="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-lg">
											Class
										</th>
										<th class="h-12 px-4 align-middle font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-right text-lg">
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
											<EditButton />
											<DeleteButton />
										</td>
									</tr>
									<tr class="border-b-0 transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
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
											<EditButton />
											<DeleteButton />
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

export default StudentsPage;

function EditButton() {
	return (
		<button class="hover:bg-accent-400 inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-10 w-10">
			<EditItemIcon />
			<span class="sr-only">Edit</span>
		</button>
	);
}

function DeleteButton() {
	return (
		<button class="hover:bg-red-500 inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-10 w-10">
			<DeleteItemIcon />
			<span class="sr-only">Delete</span>
		</button>
	);
}
