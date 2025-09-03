import { RecentActivity } from "@/domain/entities/recent-activity"
import { DashboardRepository } from "@/domain/repositories/dashboard.repository"

export class InMemoryDashboardRepository implements DashboardRepository {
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
