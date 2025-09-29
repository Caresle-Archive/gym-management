import { dashboardService } from "@/application/serve/dashboard.server"
import { ResponseStatus } from "@/constants/response-status"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"

export async function GET() {
	try {
		const recentActivity = await dashboardService.getUpcomingPayments()
		return apiResponse({
			data: recentActivity,
			status: ResponseStatus.OK,
			message: "Upcoming payments retrieved successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}
