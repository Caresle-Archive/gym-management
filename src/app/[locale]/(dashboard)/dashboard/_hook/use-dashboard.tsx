"use client"

import { dashboardConsumer } from "@/application/client/dashboard.client"
import { queryKeys } from "@/constants/queryKeys"
import { RecentActivity } from "@/domain/entities/recent-activity"
import { useQuery } from "@tanstack/react-query"
import { createContext, useContext, useMemo, useState } from "react"

interface DashboardContext {
	recentActivity: RecentActivity[]
}

const DashboardContext = createContext<DashboardContext>({
	recentActivity: [],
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

	const recentActivity = useMemo(
		() => QRecentActivity.data ?? [],
		[QRecentActivity.data],
	)

	const value: DashboardContext = {
		recentActivity,
	}

	return <DashboardContext value={value}>{children}</DashboardContext>
}
