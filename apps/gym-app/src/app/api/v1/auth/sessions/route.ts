import { authService } from "@/application/serve/auth.server"
import { ResponseStatus } from "@/constants/response-status"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"

export async function GET() {
	try {
		const token = await authService.getTokenData()
		if (!token) {
			return apiResponse({
				data: null,
				status: ResponseStatus.UNAUTHORIZED,
				message: "Unauthorized",
			})
		}

		const sessions = await authService.getUserSessions(token.id)
		return apiResponse({
			data: sessions,
			status: ResponseStatus.OK,
			message: "User sessions retrieved successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}
