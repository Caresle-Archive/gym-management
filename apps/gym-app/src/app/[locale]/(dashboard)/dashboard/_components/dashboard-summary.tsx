"use client"
import Icons from "@/components/icons"
import React from "react"
import DashboardCard from "./dashboard-card"
import { useTranslations } from "next-intl"
import { langNamespace } from "@/constants/langNamespace"
import { useDashboard } from "../_hook/use-dashboard"

export default function DashboardSummary() {
	const t = useTranslations(langNamespace.dashboard)
	const { topCards } = useDashboard()

	return (
		<div className="grid grid-cols-4 gap-2">
			<DashboardCard
				title={t("totalMembers")}
				value={topCards.totalMembers?.value || "0"}
				subTitle={topCards.totalMembers?.notes || ""}
				icon={<Icons.Misc.Users className="size-8" />}
			/>
			<DashboardCard
				title={t("activeSubscriptions")}
				value={topCards.activeSubscriptions?.value || "0"}
				subTitle={topCards.activeSubscriptions?.notes || ""}
				icon={<Icons.Misc.Card className="size-8" />}
			/>
			<DashboardCard
				title={t("monthlyRevenue")}
				value={topCards.monthlyRevenue?.value || "0"}
				subTitle={topCards.monthlyRevenue?.notes || ""}
				icon={<Icons.Misc.Chart className="size-8" />}
			/>
			{/* <DashboardCard
				title={t("equipmentStatus")}
				value={topCards.equipmentStatus?.value || "0"}
				subTitle={topCards.equipmentStatus?.notes || ""}
				icon={<Icons.Misc.Dumbbell className="size-8" />}
			/> */}
		</div>
	)
}
