import { RecentActivity } from "@/domain/entities/recent-activity"
import { UpcomingPayments } from "@/domain/entities/upcoming-payments"
import { DashboardRepository } from "@/domain/repositories/dashboard.repository"

export class InMemoryDashboardRepository implements DashboardRepository {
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
