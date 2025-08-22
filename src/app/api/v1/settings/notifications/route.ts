import { settingsService } from "@/application/services/settings.service"
import { ResponseStatus } from "@/constants/response-status"
import { settingsNotificationsSchema } from "@/domain/validators/settings.validator"
import { apiResponse } from "@/helpers/api-response"
import { NextRequest } from "next/server"
import z from "zod"

export async function PUT(req: NextRequest) {
	try {
		const json = await req.json()
		const validated = settingsNotificationsSchema.safeParse(json)

		if (!validated.success) {
			const errors = z.flattenError(validated.error).fieldErrors
			return apiResponse({
				data: null,
				message: "Invalid data",
				status: ResponseStatus.BAD_REQUEST,
				errors,
			})
		}
		await settingsService.updateNotifications(validated.data)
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
