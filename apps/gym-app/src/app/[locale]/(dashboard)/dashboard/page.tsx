import GeneralDashboardLayout from "@/components/layout/general-dashboard-layout"
import GeneralHeaderSection from "@/components/shared/general-header-section"
import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"
import React from "react"
import DashboardSummary from "./_components/dashboard-summary"
import DashboardRecentActivity from "./_components/dashboard-recent-activity"
import DashboardUpcomingPayments from "./_components/dashboard-upcoming-payments"
import { DashboardProvider } from "./_hook/use-dashboard"

export default function DashboardPage() {
	const t = useTranslations(langNamespace.dashboard)
	return (
		<DashboardProvider>
			<div className="flex h-full overflow-y-auto">
				<GeneralDashboardLayout>
					<GeneralHeaderSection
						title={t("title")}
						description={t("description")}
						actions={<></>}
					/>
					<DashboardSummary />
					<div className="bg-slate-100 flex-1 rounded-lg flex p-2 gap-2 overflow-y-auto">
						<DashboardRecentActivity />
						<DashboardUpcomingPayments />
					</div>
				</GeneralDashboardLayout>
			</div>
		</DashboardProvider>
	)
}
