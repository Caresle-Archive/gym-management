import { RecentActivity } from "../entities/recent-activity"
import { UpcomingPayments } from "../entities/upcoming-payments"

export interface DashboardRepository {
	getRecentActivity(): Promise<RecentActivity[]>
	getUpcomingPayments(): Promise<UpcomingPayments[]>
}
