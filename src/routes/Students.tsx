import { For, createResource } from "solid-js";
import { DeleteItemIcon, EditItemIcon, NewItemIcon } from "../assets/icons";
import { useSupabase } from "solid-supabase";
import Card from "../components/Card";
import { Database } from "../database/types";

export function StudentsPage() {
	const supabase = useSupabase<Database>();
	const [students] = createResource(async () => {
		const { data, error } = await supabase.from("students").select("*");
		// .returns<Database["public"]["Tables"]["students"]["Row"]>();
		if (error) {
			console.error("error", error);
		}
		return data;
	});

	return (
		<>
			<div class="flex flex-col w-full h-full bg-background-100 text-text-950">
				<main class="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-10">
					<div class="flex items-center justify-between">
						<h1 class="text-2xl font-bold md:text-3xl lg:text-4xl">
							Students
						</h1>
						<button class="bg-primary-400 hover:bg-primary-500 inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-9 rounded-md px-3">
							<NewItemIcon />
							Add Student
						</button>
					</div>
					<Card>
						<div class="relative w-full overflow-auto">
							<table class="w-full caption-bottom text-sm grid-cols-4 grid-flow-row">
								<thead class="[&amp;_tr]:border-b">
									<tr class="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted text-left">
										<StudentTableHeader title="Student Name" />
										<StudentTableHeader title="Student ID" />
										<StudentTableHeader title="Email" />
										<th class="text-[clamp(1.5rem,2.5vw,2.5rem)] px-4 align-right font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 min-w-4 max-w-fit">
											Actions
										</th>
									</tr>
								</thead>
								<tbody class="[&amp;_tr:last-child]:border-0">
									<For
										each={
											students() as unknown as readonly any[]
										}
										fallback={
											<p class="text-lg">Loading...</p>
										}
									>
										{(student) => (
											<StudentItem student={student} />
										)}
									</For>
								</tbody>
							</table>
						</div>
					</Card>
				</main>
			</div>
		</>
	);
}

export default StudentsPage;

function StudentTableHeader(props: { title: string }) {
	return (
		<th class="text-[clamp(1.5rem,2.5vw,2.5rem)] px-4 align-middle font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 min-w-4 max-w-fit">
			{props.title}
		</th>
	);
}

function StudentItem(props: {
	student: Database["public"]["Tables"]["students"]["Row"];
}) {
	return (
		<tr class="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
			<td class="p-4 text-left align-middle [&amp;:has([role=checkbox])]:pr-0 font-medium">
				{props.student.student_name}
			</td>
			<td class="p-4 text-left align-middle [&amp;:has([role=checkbox])]:pr-0">
				{props.student.student_id}
			</td>
			<td class="p-4 text-left align-middle [&amp;:has([role=checkbox])]:pr-0">
				{props.student.email}
			</td>
			<td class="p-4 align-middle [&amp;:has([role=checkbox])]:pr-0 text-right flex gap-1 justify-end">
				<EditButton />
				<DeleteButton />
			</td>
		</tr>
	);
}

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
