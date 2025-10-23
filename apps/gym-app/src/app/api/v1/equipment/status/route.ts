import { equipmentService } from "@/application/serve/equipment.server"
import { ResponseStatus } from "@/constants/response-status"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"

export async function GET() {
	try {
		const data = await equipmentService.getStatusCounts()

		return apiResponse({
			status: ResponseStatus.OK,
			data,
			message: "Equipment status counts retrieved successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}
