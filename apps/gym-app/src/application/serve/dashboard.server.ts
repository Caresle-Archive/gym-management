import { InMemoryDashboardRepository } from "@/infrastructure/repository/dashboard/in-memory-dashboard.repository"
import { DashboardService } from "../services/dashboard.service"

export const dashboardService = new DashboardService(
	new InMemoryDashboardRepository(),
)
