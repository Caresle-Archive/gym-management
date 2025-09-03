"use client"

import { dashboardConsumer } from "@/application/client/dashboard.client"
import { queryKeys } from "@/constants/queryKeys"
import { RecentActivity } from "@/domain/entities/recent-activity"
import { UpcomingPayments } from "@/domain/entities/upcoming-payments"
import { useQuery, UseQueryResult } from "@tanstack/react-query"
import { createContext, useContext, useMemo, useState } from "react"

interface DashboardContext {
	recentActivity: RecentActivity[]
	upcomingPayments: UpcomingPayments[]
	QRecentActivity: UseQueryResult<RecentActivity[], unknown>
	QUpcomingPayments: UseQueryResult<UpcomingPayments[], unknown>
}

const DashboardContext = createContext<DashboardContext>({
	recentActivity: [],
	upcomingPayments: [],
	QRecentActivity: {} as UseQueryResult<RecentActivity[], unknown>,
	QUpcomingPayments: {} as UseQueryResult<UpcomingPayments[], unknown>,
})

export const useDashboard = () => useContext(DashboardContext)

export const DashboardProvider = ({
	children,
}: {
	children: React.ReactNode
}) => {
	const QRecentActivity = useQuery({
		queryKey: [queryKeys.dashboardRecentActivity],
		queryFn: () => dashboardConsumer.getRecentActivity(),
	})

	const QUpcomingPayments = useQuery({
		queryKey: [queryKeys.dashboardUpcomingPayments],
		queryFn: () => dashboardConsumer.getUpcomingPayments(),
	})

	const recentActivity = useMemo(
		() => QRecentActivity.data ?? [],
		[QRecentActivity.data],
	)

	const upcomingPayments = useMemo(
		() => QUpcomingPayments.data ?? [],
		[QUpcomingPayments.data],
	)

	const value: DashboardContext = {
		recentActivity,
		upcomingPayments,
		QRecentActivity,
		QUpcomingPayments,
	}

	return <DashboardContext value={value}>{children}</DashboardContext>
}
