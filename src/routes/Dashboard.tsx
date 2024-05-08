import {
	For,
	createResource,
	createSignal,
	onCleanup,
	onMount,
} from "solid-js";
import Card from "@components/Card";
import { useSupabase } from "@client";
import { Database } from "@database";

export function Dashboard() {
	const supabase = useSupabase();

	const [totalStudents, setTotalStudents] = createSignal(0);

	const [presentToday, setPresentToday] = createSignal(0);

	const [absentToday, setAbsentToday] = createSignal(0);

	const [attendanceRate, setAttendanceRate] = createSignal(0);

	const [classNames, setClassNames] = createSignal<string[]>([]);

	onMount(async () => {
		const { data, error, count } = await supabase
			.from("students")
			.select("*", { count: "exact" });

		if (error) {
			console.error("error", error);
		}

		setTotalStudents(count || 0);
		return { data, count };
	});

	onMount(async () => {
		const { data, error } = await supabase.from("classes").select("*");
		if (error) {
			console.error("error", error);
		}

		setClassNames(data?.map((c) => c.class_name) ?? []);
		return data;
	});

	onCleanup(() => {
		localStorage.setItem("totalStudents", totalStudents().toString());
		localStorage.setItem("presentToday", presentToday().toString());
		localStorage.setItem("absentToday", absentToday().toString());
		localStorage.setItem("attendanceRate", attendanceRate().toString());
	});

	const [attendance] = createResource(async () => {
		const { data, error } = await supabase.from("attendance").select(`
			status,
			mark_timestamp,
			students(student_name),
			classes(class_name)
			`);
		if (error) {
			console.error("error", error);
		}
		setPresentToday(
			data?.filter((a) => a.status === "present").length ??
				parseInt(localStorage.getItem("presentToday") ?? "0") ??
				0
		);

		setAbsentToday(
			data?.reduce(
				(total, a) => total + (a.status === "absent" ? 1 : 0),
				0
			) ??
				parseInt(localStorage.getItem("absentToday") ?? "0") ??
				0
		);

		setAttendanceRate(
			totalStudents()
				? Math.floor((10000 * presentToday()) / totalStudents()) / 100
				: 0
		);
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
						<div class="grid grid-cols-4 gap-4 overflow-auto">
							<DashboardSummaryCard
								title="Total Students"
								value={`${totalStudents()}`}
							/>
							<DashboardSummaryCard
								title="Present Today"
								value={`${presentToday()}`}
							/>

							<DashboardSummaryCard
								title="Absent Today"
								value={`${absentToday()}`}
							/>
							<DashboardSummaryCard
								title="Attendance Rate"
								value={`${attendanceRate()}%`}
							/>
						</div>
					</section>
					<section>
						<h2 class="text-xl font-bold mb-4">
							Student Attendance Records
						</h2>
						<Card>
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
									<For each={attendance()}>
										{(a) => (
											<AttendanceRecord
												student={
													a.students?.student_name!
												}
												class={a.classes?.class_name!}
												status={a.status!}
												date={a.mark_timestamp!}
											/>
										)}
									</For>
								</tbody>
							</table>
						</Card>
					</section>
					<div class="grid grid-cols-2 gap-6">
						<section>
							<h2 class="text-2xl font-bold mb-4">
								Take Attendance
							</h2>
							<Card>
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
											<For each={classNames()}>
												{(name) => (
													<option>{name}</option>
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
							</Card>
						</section>
						<section>
							<h2 class="text-2xl font-bold mb-4">
								Attendance Reports
							</h2>
							<Card>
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
											<For each={classNames()}>
												{(name) => (
													<option>{name}</option>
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
							</Card>
						</section>
					</div>
				</main>
			</div>
		</>
	);
}

export default Dashboard;

export type AttendanceStatus = Database["public"]["Enums"]["attendance_status"];

function DashboardSummaryCard(props: { title: string; value: string }) {
	return (
		<Card>
			<h3 class="text-lg font-bold mb-2">{props.title}</h3>
			<p class="text-4xl font-bold">{props.value}</p>
		</Card>
	);
}

// Define a function to determine the color class based on the status
const getStatusColorClass = (status: AttendanceStatus) => {
	switch (status) {
		case "present":
			return "text-green-500";
		case "late":
			return "text-yellow-500";
		case "absent":
			return "text-red-500";
		case "excused":
			return "text-blue-500";
		case "other":
		default:
			return "text-gray-500";
	}
};

function AttendanceRecord(props: {
	student: string;
	class: string;
	status: AttendanceStatus;
	date: string;
}) {
	// Use the function to get the appropriate color class
	const statusColorClass = getStatusColorClass(props.status);

	return (
		<tr class="border-b border-gray-200 dark:border-gray-700 text-center">
			<td class="px-4 py-2">{props.student}</td>
			<td class="px-4 py-2">{props.class}</td>
			<td class={`px-4 py-2 ${statusColorClass}`}>{props.status}</td>
			<td class="px-4 py-2">
				{new Date(props.date).toLocaleDateString()}
			</td>
		</tr>
	);
}
