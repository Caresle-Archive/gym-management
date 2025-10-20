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
		return []
	}

	async getTopCardData(): Promise<TopCardDashboard> {
		return new Promise(resolve => {
			setTimeout(() => {
				resolve({
					totalMembers: {
						value: "150",
						notes: "5% increase from last month",
					},
					activeSubscriptions: {
						value: "120",
						notes: "10% increase from last month",
					},
					monthlyRevenue: {
						value: "$12,000",
						notes: "8% increase from last month",
					},
					equipmentStatus: {
						value: "All operational",
						notes: "No issues reported",
					},
				})
			}, 1000)
		})
	}
}
