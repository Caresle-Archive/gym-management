import { equipmentCategoryService } from "@/application/services/equipment-category.service"
import { ResponseStatus } from "@/constants/response-status"
import { equipmentCategoryValidator } from "@/domain/validators/equipment.validator"
import { apiResponse } from "@/helpers/api-response"
import { NextRequest } from "next/server"
import z from "zod"

export async function GET() {
	try {
		const equipmentCategories = await equipmentCategoryService.getAll()
		return apiResponse({
			data: equipmentCategories,
			status: ResponseStatus.OK,
			message: "Equipment categories retrieved successfully",
		})
	} catch (error) {
		console.error(error)
		return apiResponse({
			data: null,
			status: ResponseStatus.INTERNAL_SERVER_ERROR,
			message: "Server error",
		})
	}
}

export async function POST(req: NextRequest) {
	try {
		const json = await req.json()

		const validated = equipmentCategoryValidator.safeParse(json)

		if (!validated.success) {
			const errors = z.flattenError(validated.error)
			return apiResponse({
				data: null,
				status: ResponseStatus.BAD_REQUEST,
				message: "Invalid data",
				errors: errors.fieldErrors,
			})
		}

		const equipmentCategory = equipmentCategoryService.create(validated.data)

		return apiResponse({
			data: equipmentCategory,
			status: ResponseStatus.CREATED,
			message: "Equipment category created successfully",
		})
	} catch (error) {
		console.error(error)
		return apiResponse({
			data: null,
			status: ResponseStatus.INTERNAL_SERVER_ERROR,
			message: "Server error",
		})
	}
}
