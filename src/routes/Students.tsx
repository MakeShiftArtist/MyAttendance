import {
	For,
	JSXElement,
	createEffect,
	createResource,
	createSignal,
} from "solid-js";
import { NewItemIcon } from "../assets/icons";
import { useSupabase } from "@client";
import Card from "../components/Card";
import { Database } from "../database/schema";
import { TextInput } from "@/components/TextInput";
import { Dialog, DialogTitle, Slide } from "@suid/material";
import { TransitionProps } from "@suid/material/transitions";
import { DeleteButton, EditButton } from "@/components/Buttons";
import { useNavigate } from "@solidjs/router";

function Transition(props: TransitionProps & { children: JSXElement }) {
	return <Slide direction="up" {...props} />;
}

export function NewStudentButton() {
	const [open, setOpen] = createSignal(false);

	return (
		<>
			<button
				class="bg-primary-400 hover:bg-primary-500 p-2 rounded-lg flex items-center"
				onClick={() => setOpen(true)}
			>
				<NewItemIcon />
				New Student
			</button>
			<Dialog
				open={open()}
				onClose={() => setOpen(false)}
				TransitionComponent={Transition}
			>
				<DialogTitle>New Student</DialogTitle>
			</Dialog>
		</>
	);
}
export function NewStudentModal() {
	const navigate = useNavigate();
	const supabase = useSupabase();
	createEffect(async () => {
		console.log("effect ran");
		if (!(await supabase.auth.getSession()).data.session) {
			console.log("navigating");
			navigate("/login", { replace: true });
		}
	});
	return (
		<div
			id="new-student-modal"
			class="bg-background-700 dark:bg-background-200 rounded-lg p-4 shadow-background-300 shadow-md hidden fixed flex-col max-w-sm"
		>
			<h1>New Student</h1>
			<form
				onSubmit={(e) => e.preventDefault()}
				class="relative bg-background-200 m-auto p-0 shadow-sm"
			>
				<label>
					Student Name
					<TextInput type="text" name="student-name" />
				</label>

				<label>
					Student Email
					<TextInput type="text" name="student-email" />
				</label>

				<label>
					Student ID
					<TextInput type="text" name="student-id" />
				</label>

				<button
					type="submit"
					class="bg-primary-500 hover:bg-primary-600 m-4 p-2 rounded-lg"
				>
					Submit
				</button>
			</form>
		</div>
	);
}

export function StudentsPage() {
	const supabase = useSupabase();

	const [students] = createResource(async () => {
		const { data, error } = await supabase.from("students").select("*");
		if (error) {
			console.error("error", error);
		}
		return data;
	});

	return (
		<>
			<main class="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-10">
				<div class="flex items-center justify-between">
					<h1 class="text-2xl font-bold md:text-3xl lg:text-4xl">
						Students
					</h1>
					<NewStudentButton />
				</div>
				<div class="">
					<Card>
						<div class="relative w-full overflow-auto">
							<table class="w-full caption-bottom text-sm grid-cols-4 grid-flow-row">
								<thead class="[&amp;_tr]:border-b">
									<tr class="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted text-left">
										<StudentTableHeader title="Student Name" />
										<StudentTableHeader title="Student ID" />
										<StudentTableHeader title="Email" />
										<th class="text-[clamp(1.5rem,2.5vw,2.5rem)] px-4 text-right font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 min-w-4 max-w-fit">
											Actions
										</th>
									</tr>
								</thead>
								<tbody class="[&amp;_tr:last-child]:border-0">
									<For
										each={students.latest ?? students()}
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
				</div>
			</main>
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
		<tr class="border-b border-background-300 transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted text-[clamp(1rem,2.5vw,1.5rem)]">
			<td class="p-4 text-left align-middle [&amp;:has([role=checkbox])]:pr-0">
				{props.student.student_name}
			</td>
			<td class="p-4 text-left align-middle [&amp;:has([role=checkbox])]:pr-0">
				{props.student.student_id}
			</td>
			<td class="p-4 text-left align-middle [&amp;:has([role=checkbox])]:pr-0">
				{props.student.email}
			</td>
			<td class="p-4 align-middle [&amp;:has([role=checkbox])]:pr-0 text-right flex gap-2 justify-end">
				<EditButton />
				<DeleteButton />
			</td>
		</tr>
	);
}
