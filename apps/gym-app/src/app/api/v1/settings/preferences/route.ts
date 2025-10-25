import { settingsService } from "@/application/serve/settings.server"
import { ResponseStatus } from "@/constants/response-status"
import { PERMISSIONS } from "@/constants/permissions"
import { settingsPreferencesSchema } from "@/domain/validators/settings.validator"
import { apiResponse } from "@/helpers/api-response"
import { hasAccess } from "@/helpers/has-access"
import { NextRequest } from "next/server"
import z from "zod"

const updatePreferences = async (req: NextRequest, params: any) => {
	try {
		const json = await req.json()
		const validated = settingsPreferencesSchema.safeParse(json)

		if (!validated.success) {
			const errors = z.flattenError(validated.error).fieldErrors
			return apiResponse({
				data: null,
				message: "Invalid data",
				status: ResponseStatus.BAD_REQUEST,
				errors,
			})
		}

		await settingsService.updatePreferences(validated.data)
		return apiResponse({
			data: null,
			message: "Preferences updated successfully",
			status: ResponseStatus.OK,
		})
	} catch (error) {
		console.error(error)
		return apiResponse({
			data: null,
			message: "Error updating preferences",
			status: ResponseStatus.INTERNAL_SERVER_ERROR,
		})
	}
}

export async function PUT(req: NextRequest, params: any) {
	return hasAccess(
		PERMISSIONS.UPDATE_SETTINGS.name,
		req,
		params,
		updatePreferences,
	)
}
