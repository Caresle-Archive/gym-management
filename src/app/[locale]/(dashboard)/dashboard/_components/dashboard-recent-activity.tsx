import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"
import React from "react"

const RecentActivityCard = () => {
	return (
		<div className="flex-1 flex items-center justify-between p-2">
			<div>
				<h1 className="font-semibold">John Doe</h1>
				<p className="text-slate-500">Due Today</p>
			</div>
			<p className="font-bold">$100</p>
		</div>
	)
}

export default function DashboardRecentActivity() {
	const t = useTranslations(langNamespace.dashboard)
	return (
		<div className="bg-white w-full flex-col overflow-y-auto flex p-2 rounded-lg">
			<h3 className="font-semibold text-xl">{t("recentActivity")}</h3>
			<div className="flex-1 overflow-y-auto flex flex-col gap-2">
				{Array.from({ length: 10 }).map((_, i) => (
					<RecentActivityCard key={i} />
				))}
			</div>
		</div>
	)
}
