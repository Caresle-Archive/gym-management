import { authService } from "@/application/serve/auth.server"
import { ResponseStatus } from "@/constants/response-status"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { NextRequest } from "next/server"

interface AdminUserParams {
	params: Promise<{ user: string }>
}

export async function DELETE(req: NextRequest, { params }: AdminUserParams) {
	try {
		const userId = (await params).user

		const deleted = await authService.deleteAccountByAdmin(userId)

		const status = deleted ? ResponseStatus.OK : ResponseStatus.NOT_FOUND

		return apiResponse({
			data: deleted,
			status,
			message: deleted ? "User account deleted successfully" : "User not found",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}
