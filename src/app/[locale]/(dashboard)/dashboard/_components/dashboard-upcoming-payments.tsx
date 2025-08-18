import React from "react"

export default function DashboardUpcomingPayments() {
	return (
		<div className="bg-white w-full flex-col overflow-y-auto flex p-2 rounded-lg">
			<h3 className="font-semibold text-xl">Upcoming Payments</h3>
			<div className="flex-1 overflow-y-auto">
				{Array.from({ length: 10 }).map((_, i) => (
					<div key={i} className="flex items-center gap-2 p-2">
						<div className="w-10 h-10 rounded-full bg-slate-200"></div>
						<div className="flex-1 flex flex-col">
							<div className="font-semibold">
								{i % 2 === 0 ? "John Doe" : "Jane Doe"}
							</div>
							<div className="text-slate-500">
								{i % 2 === 0 ? "New client" : "New subscription"}
							</div>
						</div>
					</div>
				))}
			</div>
		</div>
	)
}
