import { RecentActivity } from "@/domain/entities/recent-activity"
import { TopCardDashboard } from "@/domain/entities/top-card-dashboard"
import { UpcomingPayments } from "@/domain/entities/upcoming-payments"
import { DashboardRepository } from "@/domain/repositories/dashboard.repository"

export class InMemoryDashboardRepository implements DashboardRepository {
	getTopCardData(): Promise<TopCardDashboard> {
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

	getUpcomingPayments(): Promise<UpcomingPayments[]> {
		return new Promise(resolve => {
			setTimeout(() => {
				resolve([
					{
						id: "1",
						amount: 100,
						client: {
							id: "1",
							name: "John Doe",
						},
					},
				])
			}, 1000)
		})
	}

	getRecentActivity(): Promise<RecentActivity[]> {
		return new Promise(resolve => {
			setTimeout(() => {
				resolve([
					{
						id: "1",
						title: "New client added",
						value: "John Doe",
						createdAt: new Date(),
					},
					{
						id: "2",
						title: "New client added",
						value: "John Doe",
						createdAt: new Date(),
					},
					{
						id: "3",
						title: "New client added",
						value: "John Doe",
						createdAt: new Date(),
					},
				])
			}, 1000)
		})
	}
}
