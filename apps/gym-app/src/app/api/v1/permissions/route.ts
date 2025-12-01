import { permissionService } from "@/application/serve/permission.server"
import { ResponseStatus } from "@/constants/response-status"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"

export async function GET() {
	try {
		const permissions = await permissionService.getAll()

		return apiResponse({
			data: permissions,
			message: "Permissions retrieved successfully",
			status: ResponseStatus.OK,
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}
