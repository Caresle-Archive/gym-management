import { settingsService } from "@/application/serve/settings.server"
import { ResponseStatus } from "@/constants/response-status"
import { MediaShare } from "@/domain/entities/media-share"
import { mediaShareListValidator } from "@/domain/validators/media-share.validator"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import z from "zod"

export async function GET() {
	try {
		const data = await settingsService.getSharingOptions()

		return apiResponse({
			data,
			message: "Sharing options retrieved successfully",
			status: ResponseStatus.OK,
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

export async function PUT(req: Request) {
	try {
		const json = await req.json()

		const validated = mediaShareListValidator.safeParse(json)

		if (!validated.success) {
			const errors = z.flattenError(validated.error).fieldErrors
			// TODO: check how to handle array errors properly
			console.log(errors)
			return apiResponse({
				data: null,
				status: ResponseStatus.BAD_REQUEST,
				message: "Invalid data",
				errors: {},
			})
		}

		const data = await settingsService.updateSharingOptions(
			validated.data as MediaShare[],
		)

		return apiResponse({
			data,
			message: "Sharing options updated successfully",
			status: ResponseStatus.OK,
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}
