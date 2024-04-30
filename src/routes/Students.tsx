import { For, JSXElement, createResource, createSignal } from "solid-js";
import { NewItemIcon } from "../assets/icons";
import { useSupabase } from "@client";
import Card from "../components/Card";
import { Database } from "../database/schema";
import { TextInput } from "@/components/TextInput";
import { Button, Dialog, DialogTitle, Slide } from "@suid/material";
import { TransitionProps } from "@suid/material/transitions";
import { DeleteButton, EditButton } from "@/components/Buttons";

function Transition(props: TransitionProps & { children: JSXElement }) {
	return <Slide direction="up" {...props} />;
}

export function NewStudentButton() {
	const [open, setOpen] = createSignal(false);
	<Button onClick={() => setOpen(true)}>New Student</Button>;
	return (
		<Dialog
			open={open()}
			onClose={() => setOpen(false)}
			TransitionComponent={Transition}
		>
			<DialogTitle>New Student</DialogTitle>
		</Dialog>
	);
}
export function NewStudentModal() {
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

export function FlowbiteModal() {
	return (
		<div
			id="new-student-modal"
			tabindex="-1"
			aria-hidden="true"
			class="hidden overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full"
		>
			<div class="relative p-4 w-full max-w-2xl max-h-full">
				<div class="relative bg-white rounded-lg shadow dark:bg-gray-700">
					<div class="flex items-center justify-between p-4 md:p-5 border-b rounded-t dark:border-gray-600">
						<h3 class="text-xl font-semibold text-gray-900 dark:text-white">
							Terms of Service
						</h3>
						<button
							type="button"
							class="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
							data-modal-hide="default-modal"
						>
							<svg
								class="w-3 h-3"
								aria-hidden="true"
								xmlns="http://www.w3.org/2000/svg"
								fill="none"
								viewBox="0 0 14 14"
							>
								<path
									stroke="currentColor"
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
								/>
							</svg>
							<span class="sr-only">Close modal</span>
						</button>
					</div>
					<div class="p-4 md:p-5 space-y-4">
						<p class="text-base leading-relaxed text-gray-500 dark:text-gray-400">
							With less than a month to go before the European
							Union enacts new consumer privacy laws for its
							citizens, companies around the world are updating
							their terms of service agreements to comply.
						</p>
						<p class="text-base leading-relaxed text-gray-500 dark:text-gray-400">
							The European Union’s General Data Protection
							Regulation (G.D.P.R.) goes into effect on May 25 and
							is meant to ensure a common set of data rights in
							the European Union. It requires organizations to
							notify users as soon as possible of high-risk data
							breaches that could personally affect them.
						</p>
					</div>
					<div class="flex items-center p-4 md:p-5 border-t border-gray-200 rounded-b dark:border-gray-600">
						<button
							data-modal-hide="default-modal"
							type="button"
							class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-800 dark:focus:ring-blue-400"
						>
							I accept
						</button>
						<button
							data-modal-hide="default-modal"
							type="button"
							class="py-2.5 px-5 ms-3 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-600 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
						>
							Decline
						</button>
					</div>
				</div>
			</div>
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
					<button
						data-modal-toggle="new-student-modal"
						data-modal-target="new-student-modal"
						onClick={() => {
							document
								.getElementById("new-student-modal")
								?.classList.toggle("hidden");
						}}
						class="bg-primary-400 hover:bg-primary-500 inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-9 rounded-md px-3"
					>
						<NewItemIcon />
						Add Student
					</button>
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
