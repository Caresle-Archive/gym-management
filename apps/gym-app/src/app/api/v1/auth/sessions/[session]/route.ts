import { authService } from "@/application/serve/auth.server"
import { ResponseStatus } from "@/constants/response-status"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { NextRequest } from "next/server"

interface SessionParams {
	params: Promise<{ session: string }>
}

export async function DELETE(_: NextRequest, { params }: SessionParams) {
	try {
		const sessionId = (await params).session
		await authService.removeSession(sessionId)

		return apiResponse({
			data: null,
			status: ResponseStatus.OK,
			message: "Session removed successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}
