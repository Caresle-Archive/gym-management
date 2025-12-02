"use client"
import GeneralDashboardLayout from "@/components/layout/general-dashboard-layout"
import GeneralHeaderSection from "@/components/shared/general-header-section"
import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"
import DashboardSummary from "./_components/dashboard-summary"
import DashboardRecentActivity from "./_components/dashboard-recent-activity"
import DashboardUpcomingPayments from "./_components/dashboard-upcoming-payments"
import { DashboardProvider } from "./_hook/use-dashboard"
import { useSocket } from "@/hooks/use-socket"
import { SOCKET_EVENTS } from "@/constants/socket-events"
import { useQueryClient } from "@tanstack/react-query"
import { queryKeys } from "@/constants/queryKeys"

export default function DashboardPage() {
	const t = useTranslations(langNamespace.dashboard)
	const queryClient = useQueryClient()

	useSocket({
		[SOCKET_EVENTS.DASHBOARD.REFRESH_DASHBOARD]: () => {
			// ? For the moment is enough to just invalidate the queries in the hooks
			queryClient.invalidateQueries({
				queryKey: [queryKeys.dashboardRecentActivity],
			})
			queryClient.invalidateQueries({
				queryKey: [queryKeys.dashboardUpcomingPayments],
			})
			queryClient.invalidateQueries({
				queryKey: [queryKeys.dashboardTopCards],
			})
		},
	})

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
					<div className="bg-neutral-100 dark:bg-neutral-900 flex-1 rounded-lg flex p-2 gap-2 overflow-y-auto">
						<DashboardRecentActivity />
						<DashboardUpcomingPayments />
					</div>
				</GeneralDashboardLayout>
			</div>
		</DashboardProvider>
	)
}
