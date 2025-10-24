import { equipmentCategoryService } from "@/application/serve/equipment-category.server"
import { PERMISSIONS } from "@/constants/permissions"
import { ResponseStatus } from "@/constants/response-status"
import { equipmentCategoryValidator } from "@/domain/validators/equipment.validator"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { hasAccess } from "@/helpers/has-access"
import { NextRequest } from "next/server"
import z from "zod"

const getAllEquipmentCategories = async () => {
	try {
		const equipmentCategories = await equipmentCategoryService.getAll()
		return apiResponse({
			data: equipmentCategories,
			status: ResponseStatus.OK,
			message: "Equipment categories retrieved successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

const createEquipmentCategory = async (req: NextRequest) => {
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

		const equipmentCategory = await equipmentCategoryService.create(
			validated.data,
		)

		return apiResponse({
			data: equipmentCategory,
			status: ResponseStatus.CREATED,
			message: "Equipment category created successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

export async function GET(req: NextRequest, params: any) {
	return hasAccess(
		PERMISSIONS.READ_EQUIPMENT_CATEGORY.name,
		req,
		params,
		getAllEquipmentCategories,
	)
}

export async function POST(req: NextRequest, params: any) {
	return hasAccess(
		PERMISSIONS.CREATE_EQUIPMENT_CATEGORY.name,
		req,
		params,
		createEquipmentCategory,
	)
}
