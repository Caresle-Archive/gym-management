import { templateService } from "@/application/serve/template.server"
import { ResponseStatus } from "@/constants/response-status"
import { templateValidator } from "@/domain/validators/template.validator"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { NextRequest } from "next/server"
import z from "zod"

export async function GET() {
	try {
		const data = await templateService.getAllTemplates()

		return apiResponse({
			data,
			status: ResponseStatus.OK,
			message: "Templates retrieved successfully",
		})
	} catch (error) {
		console.error("Error handling GET /v1/templates request:", error)
		return generalErrorHandler(error)
	}
}

export async function POST(req: NextRequest) {
	try {
		const json = await req.json()
		const validated = templateValidator.safeParse(json)

		if (!validated.success) {
			const errors = z.flattenError(validated.error).fieldErrors

			return apiResponse({
				data: null,
				status: ResponseStatus.BAD_REQUEST,
				message: "Invalid data",
				errors,
			})
		}

		const newTemplate = await templateService.createTemplate(validated.data)

		return apiResponse({
			data: newTemplate,
			status: ResponseStatus.CREATED,
			message: "Template created successfully",
		})
	} catch (error) {
		console.error("Error handling POST /v1/templates request:", error)
		return generalErrorHandler(error)
	}
}
