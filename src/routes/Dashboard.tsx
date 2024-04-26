import { For, createResource } from "solid-js";
import Card from "@components/Card";
import { useSupabase } from "@client";

export function Dashboard() {
	const supabase = useSupabase();

	const [students] = createResource(async () => {
		const { data, error, count } = await supabase
			.from("students")
			.select("*", { count: "exact" });
		if (error) {
			console.error("error", error);
		}
		return { data, count };
	});

	const [classes] = createResource(async () => {
		const { data, error } = await supabase.from("classes").select("*");
		if (error) {
			console.error("error", error);
		}
		return data;
	});
	return (
		<>
			<div class="flex flex-col">
				<main class="flex-1 p-6 space-y-6">
					<section>
						<h2 class="text-2xl font-bold mb-4">
							Attendance Summary
						</h2>
						<div class="grid grid-cols-4 gap-4">
							<DashboardSummaryCard
								title="Total Students"
								value={`${students()?.count ?? 0}`}
							/>
							<DashboardSummaryCard
								title="Present Today"
								value="187"
							/>

							<DashboardSummaryCard
								title="Absent Today"
								value="58"
							/>
							<DashboardSummaryCard
								title="Attendance Rate"
								value="76%"
							/>
						</div>
					</section>
					<section>
						<h2 class="text-xl font-bold mb-4">
							Student Attendance Records
						</h2>
						<div class="bg-background-700 dark:bg-background-200 rounded-lg p-4 shadow overflow-x-auto">
							<table class="w-full">
								<thead>
									<tr class="bg-background-300">
										<th class="px-4 py-2 text-center">
											Student
										</th>
										<th class="px-4 py-2 text-center">
											Student ID
										</th>
										<th class="px-4 py-2 text-center">
											Status
										</th>
										<th class="px-4 py-2 text-center">
											Last Marked
										</th>
									</tr>
								</thead>
								<tbody>
									<AttendanceRecord
										student="John Doe"
										class="Devers"
										status={AttendanceStatus.PRESENT}
										date={new Date()}
									/>
									<AttendanceRecord
										student="Jane Doe"
										class="Branch"
										status={AttendanceStatus.LATE}
										date={new Date()}
									/>
									<AttendanceRecord
										student="Bob Smith"
										class="Devers"
										status={AttendanceStatus.ABSENT}
										date={new Date()}
									/>
								</tbody>
							</table>
						</div>
					</section>
					<div class="grid grid-cols-2 gap-6">
						<section>
							<h2 class="text-2xl font-bold mb-4">
								Take Attendance
							</h2>
							<div class="bg-background-200 rounded-lg p-4 shadow">
								<form class="space-y-4">
									<div>
										<label
											for="class"
											class="block font-medium mb-2"
										>
											Class
										</label>
										<select
											id="class"
											class="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm text-text-50"
										>
											<For each={classes()}>
												{(c) => (
													<option>
														{c.class_name}
													</option>
												)}
											</For>
										</select>
									</div>
									<div>
										<label
											for="date"
											class="block font-medium mb-2"
										>
											Date
										</label>
										<input
											id="date"
											class="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm text-text-50"
											type="date"
											value={new Date().toDateString()}
										/>
									</div>
									<button
										type="submit"
										class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
									>
										Take Attendance
									</button>
								</form>
							</div>
						</section>
						<section>
							<h2 class="text-2xl font-bold mb-4">
								Attendance Reports
							</h2>
							<div class="bg-background-200 rounded-lg p-4 shadow">
								<form class="space-y-4">
									<div>
										<label
											for="class"
											class="block font-medium mb-2"
										>
											Class
										</label>
										<select
											id="class"
											class="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm text-text-50"
										>
											<For each={classes()}>
												{(c) => (
													<option>
														{c.class_name}
													</option>
												)}
											</For>
										</select>
									</div>
									<div>
										<label
											for="date-range"
											class="block font-medium mb-2"
										>
											Date Range
										</label>
										<div class="flex space-x-4">
											<input
												id="date-range"
												class="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm text-text-50"
												type="date"
											/>
											<span>to</span>
											<input
												id="date-range"
												class="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm text-text-50"
												type="date"
											/>
										</div>
									</div>
									<button
										type="submit"
										class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
									>
										Generate Report
									</button>
								</form>
							</div>
						</section>
					</div>
				</main>
			</div>
		</>
	);
}

export default Dashboard;

export enum AttendanceStatus {
	PRESENT = "Present",
	LATE = "Late",
	ABSENT = "Absent",
	EXCUSED = "Excused",
	OTHER = "Other",
}

function DashboardSummaryCard(props: { title: string; value: string }) {
	return (
		<Card>
			<h3 class="text-lg font-bold mb-2">{props.title}</h3>
			<p class="text-4xl font-bold">{props.value}</p>
		</Card>
	);
}

function AttendanceRecord(props: {
	student: string;
	class: string;
	status: AttendanceStatus;
	date: Date;
}) {
	// Define a function to determine the color class based on the status
	const getStatusColorClass = (status: AttendanceStatus) => {
		switch (status) {
			case AttendanceStatus.PRESENT:
				return "text-green-500";
			case AttendanceStatus.LATE:
				return "text-yellow-500";
			case AttendanceStatus.ABSENT:
				return "text-red-500";
			case AttendanceStatus.EXCUSED:
				return "text-blue-500";
			case AttendanceStatus.OTHER:
			default:
				return "text-gray-500";
		}
	};

	// Use the function to get the appropriate color class
	const statusColorClass = getStatusColorClass(props.status);

	return (
		<tr class="border-b border-gray-200 dark:border-gray-700 text-center">
			<td class="px-4 py-2">{props.student}</td>
			<td class="px-4 py-2">{props.class}</td>
			<td class={`px-4 py-2 ${statusColorClass}`}>{props.status}</td>
			<td class="px-4 py-2">{props.date.toLocaleString()}</td>
		</tr>
	);
}
