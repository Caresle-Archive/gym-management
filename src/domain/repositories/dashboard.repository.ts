import { RecentActivity } from "../entities/recent-activity"

export interface DashboardRepository {
	getRecentActivity(): Promise<RecentActivity[]>
}
