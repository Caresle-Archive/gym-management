"use client"
import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"
import React from "react"
import { useDashboard } from "../_hook/use-dashboard"
import { RecentActivity } from "@/domain/entities/recent-activity"

const RecentActivityCard = ({
	recentActivity,
}: {
	recentActivity: RecentActivity
}) => {
	return (
		<div className="flex items-center justify-between p-2">
			<div>
				<h1 className="font-semibold">{recentActivity.title}</h1>
				<p className="text-slate-500">{recentActivity.value}</p>
			</div>
			<p className="font-bold">$100</p>
		</div>
	)
}

export default function DashboardRecentActivity() {
	const t = useTranslations(langNamespace.dashboard)
	const { recentActivity } = useDashboard()
	return (
		<div className="bg-white w-full flex-col overflow-y-auto flex p-2 rounded-lg">
			<h3 className="font-semibold text-xl">{t("recentActivity")}</h3>
			<div className="flex-1 overflow-y-auto flex flex-col gap-2">
				{recentActivity.map((recent, i) => (
					<RecentActivityCard key={i} recentActivity={recent} />
				))}
			</div>
		</div>
	)
}
