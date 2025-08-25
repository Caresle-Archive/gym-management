"use client"
import Icons from "@/components/icons"
import React from "react"
import DashboardCard from "./dashboard-card"
import { useTranslations } from "next-intl"
import { langNamespace } from "@/constants/langNamespace"

export default function DashboardSummary() {
	const t = useTranslations(langNamespace.dashboard)

	return (
		<div className="grid grid-cols-4 gap-2">
			<DashboardCard
				title={t("totalMembers")}
				value="247"
				subTitle="+12 this month"
				icon={<Icons.Misc.Users className="size-8" />}
			/>
			<DashboardCard
				title={t("activeSubscriptions")}
				value="198"
				subTitle="+8 this month"
				icon={<Icons.Misc.Card className="size-8" />}
			/>
			<DashboardCard
				title={t("monthlyRevenue")}
				value="$ 18,420"
				subTitle="+15% from last month"
				icon={<Icons.Misc.Chart className="size-8" />}
			/>
			<DashboardCard
				title={t("equipmentStatus")}
				value="24/26"
				icon={<Icons.Misc.Dumbbell className="size-8" />}
				subTitle="2 under maintenance"
			/>
		</div>
	)
}
