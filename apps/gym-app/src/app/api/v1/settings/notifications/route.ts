import { settingsService } from "@/application/serve/settings.server"
import { PERMISSIONS } from "@/constants/permissions"
import { ResponseStatus } from "@/constants/response-status"
import { settingsNotificationsSchema } from "@/domain/validators/settings.validator"
import { apiResponse } from "@/helpers/api-response"
import { hasAccess } from "@/helpers/has-access"
import { NextRequest } from "next/server"
import z from "zod"

const updateNotifications = async (req: NextRequest) => {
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
			message: "Notifications updated successfully",
			status: ResponseStatus.OK,
		})
	} catch (error) {
		console.error(error)
		return apiResponse({
			data: null,
			message: "Error updating notifications",
			status: ResponseStatus.INTERNAL_SERVER_ERROR,
		})
	}
}

export async function PUT(req: NextRequest, params: any) {
	return hasAccess(
		PERMISSIONS.UPDATE_SETTINGS.name,
		req,
		params,
		updateNotifications,
	)
}
