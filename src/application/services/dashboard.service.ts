import { RecentActivity } from "@/domain/entities/recent-activity"
import { TopCardDashboard } from "@/domain/entities/top-card-dashboard"
import { UpcomingPayments } from "@/domain/entities/upcoming-payments"
import { DashboardRepository } from "@/domain/repositories/dashboard.repository"

export class DashboardService {
	constructor(protected repository: DashboardRepository) {}

	getRecentActivity(): Promise<RecentActivity[]> {
		return this.repository.getRecentActivity()
	}

	getUpcomingPayments(): Promise<UpcomingPayments[]> {
		return this.repository.getUpcomingPayments()
	}

	getTopCardData(): Promise<TopCardDashboard> {
		return this.repository.getTopCardData()
	}
}
