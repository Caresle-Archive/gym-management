import { settingsService } from "@/application/services/settings.service"
import { ResponseStatus } from "@/constants/response-status"
import { apiResponse } from "@/helpers/api-response"

export async function GET() {
	try {
		const settings = await settingsService.getAll()
		return apiResponse({
			data: settings,
			message: "Settings retrieved successfully",
			status: ResponseStatus.OK,
		})
	} catch (error) {
		console.error(error)
		return apiResponse({
			data: null,
			message: "Error getting settings",
			status: ResponseStatus.INTERNAL_SERVER_ERROR,
		})
	}
}

export async function DELETE() {
	try {
		await settingsService.deleteAccount()
		return apiResponse({
			data: null,
			message: "Account deleted successfully",
			status: ResponseStatus.OK,
		})
	} catch (error) {
		console.error(error)
		return apiResponse({
			data: null,
			message: "Error deleting account",
			status: ResponseStatus.INTERNAL_SERVER_ERROR,
		})
	}
}
