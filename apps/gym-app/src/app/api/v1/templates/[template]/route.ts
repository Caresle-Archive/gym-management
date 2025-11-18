import { templateService } from "@/application/serve/template.server"
import { ResponseStatus } from "@/constants/response-status"
import { templateValidator } from "@/domain/validators/template.validator"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { NextRequest } from "next/server"
import z from "zod"

interface TemplateParams {
	params: Promise<{ template: string }>
}

export async function GET(_: NextRequest, { params }: TemplateParams) {
	try {
		const id = (await params).template
		const template = await templateService.getTemplateById(id)

		return apiResponse({
			data: template,
			status: ResponseStatus.OK,
			message: "Template retrieved successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

export async function PUT(req: NextRequest, { params }: TemplateParams) {
	try {
		const id = (await params).template
		const json = await req.json()

		const validated = templateValidator.safeParse({
			...json,
			id,
		})

		if (!validated.success) {
			const errors = z.flattenError(validated.error).fieldErrors
			return apiResponse({
				data: null,
				status: ResponseStatus.BAD_REQUEST,
				message: "Invalid data",
				errors,
			})
		}

		const updatedTemplate = await templateService.updateTemplate({
			...validated.data,
			id,
		})

		return apiResponse({
			data: updatedTemplate,
			status: ResponseStatus.OK,
			message: "Template updated successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

export async function DELETE(req: NextRequest, { params }: TemplateParams) {
	try {
		const id = (await params).template
		await templateService.deleteTemplate(id)

		return apiResponse({
			data: null,
			status: ResponseStatus.OK,
			message: "Template deleted successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}
