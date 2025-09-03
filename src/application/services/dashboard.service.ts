import { RecentActivity } from "@/domain/entities/recent-activity"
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
}
