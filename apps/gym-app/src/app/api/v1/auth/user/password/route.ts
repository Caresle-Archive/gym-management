import { authService } from "@/application/serve/auth.server"
import { ResponseStatus } from "@/constants/response-status"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { NextRequest } from "next/server"

export async function PUT(req: NextRequest) {
	try {
		const json = await req.json()
		const { newPassword } = json

		const changed = await authService.changePassword(newPassword)

		if (!changed) {
			return apiResponse({
				data: null,
				status: ResponseStatus.BAD_REQUEST,
				message: "Failed to change password",
			})
		}

		return apiResponse({
			data: null,
			status: ResponseStatus.OK,
			message: "Password changed successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}
