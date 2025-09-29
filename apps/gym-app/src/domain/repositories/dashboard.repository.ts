import { RecentActivity } from "../entities/recent-activity"
import { TopCardDashboard } from "../entities/top-card-dashboard"
import { UpcomingPayments } from "../entities/upcoming-payments"

export interface DashboardRepository {
	getRecentActivity(): Promise<RecentActivity[]>
	getUpcomingPayments(): Promise<UpcomingPayments[]>
	getTopCardData(): Promise<TopCardDashboard>
}
