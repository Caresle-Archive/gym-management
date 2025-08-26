import { RecentActivity } from "@/domain/entities/recent-activity"
import { DashboardRepository } from "@/domain/repositories/dashboard.repository"

export class InMemoryDashboardRepository implements DashboardRepository {
	getRecentActivity(): Promise<RecentActivity[]> {
		throw new Error("Method not implemented.")
	}
}
