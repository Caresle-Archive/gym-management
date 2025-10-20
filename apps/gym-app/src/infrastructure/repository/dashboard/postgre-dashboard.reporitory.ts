import { RecentActivity } from "@/domain/entities/recent-activity"
import { TopCardDashboard } from "@/domain/entities/top-card-dashboard"
import { UpcomingPayments } from "@/domain/entities/upcoming-payments"
import { DashboardRepository } from "@/domain/repositories/dashboard.repository"
import { DashboardMapper } from "@/infrastructure/mappers/dashboard.mapper"
import { queriesDashboard } from "@/infrastructure/queries/dashboard.queries"
import { pgQuery } from "@/lib/pg"

export class PostgreDashboardRepository implements DashboardRepository {
	async getRecentActivity(): Promise<RecentActivity[]> {
		try {
			const rows = await pgQuery(queriesDashboard.getRecentActivity)

			if (!rows) return []

			const recentActivities = rows.map(record =>
				DashboardMapper.fromRecordToRecentActivity(record),
			)
			return recentActivities
		} catch (error) {
			console.error(error)
			return []
		}
	}

	async getUpcomingPayments(): Promise<UpcomingPayments[]> {
		try {
			const rows = await pgQuery(queriesDashboard.upcomingPayments)
			if (!rows) return []

			const upcomingPayments = rows.map(record =>
				DashboardMapper.fromRecordToUpcomingPayments(record),
			)
			return upcomingPayments
		} catch (error) {
			console.error(error)
			return []
		}
	}

	async getTopCardData(): Promise<TopCardDashboard> {
		const defaultValue = {
			totalMembers: {
				value: "0",
				notes: "",
			},
			activeSubscriptions: {
				value: "",
				notes: "",
			},
			monthlyRevenue: {
				value: "",
				notes: "",
			},
			equipmentStatus: {
				value: "",
				notes: "",
			},
		}

		try {
			const rows = await pgQuery(queriesDashboard.dashboardCards)
			if (!rows || rows.length === 0) return defaultValue

			const topCardData = DashboardMapper.fromRecordToTopCardDashboard(
				rows?.[0],
			)
			return topCardData
		} catch (error) {
			console.error(error)
			return defaultValue
		}
	}
}
