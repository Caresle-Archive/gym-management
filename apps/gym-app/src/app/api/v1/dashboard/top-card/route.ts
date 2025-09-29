import { dashboardService } from "@/application/serve/dashboard.server"
import { ResponseStatus } from "@/constants/response-status"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"

export async function GET() {
	try {
		const topCardData = await dashboardService.getTopCardData()
		return apiResponse({
			data: topCardData,
			status: ResponseStatus.OK,
			message: "Top card data retrieved successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}
