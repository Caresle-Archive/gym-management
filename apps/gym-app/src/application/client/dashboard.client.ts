import { ApiDashboardRepository } from "@/infrastructure/repository/dashboard/api-dashboard.repository"
import { DashboardService } from "../services/dashboard.service"

export const dashboardConsumer = new DashboardService(
	new ApiDashboardRepository(),
)
