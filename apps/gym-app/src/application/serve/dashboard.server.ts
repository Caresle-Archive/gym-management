import { InMemoryDashboardRepository } from "@/infrastructure/repository/dashboard/in-memory-dashboard.repository"
import { DashboardService } from "../services/dashboard.service"
import { PostgreDashboardRepository } from "@/infrastructure/repository/dashboard/postgre-dashboard.reporitory"

export const dashboardService = new DashboardService(
	// new InMemoryDashboardRepository(),
	new PostgreDashboardRepository(),
)
