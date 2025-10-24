import { equipmentService } from "@/application/serve/equipment.server"
import { PERMISSIONS } from "@/constants/permissions"
import { ResponseStatus } from "@/constants/response-status"
import { Equipment } from "@/domain/entities/equipment"
import { equipmentValidator } from "@/domain/validators/equipment.validator"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { hasAccess } from "@/helpers/has-access"
import { NextRequest } from "next/server"
import z from "zod"

const getAllEquipment = async () => {
	try {
		const equipment = await equipmentService.getAll()

		return apiResponse({
			data: equipment,
			status: ResponseStatus.OK,
			message: "Equipment retrieved successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

const createEquipment = async (req: NextRequest) => {
	try {
		const json = await req.json()

		const validated = equipmentValidator.safeParse(json)

		if (!validated.success) {
			const errors = z.flattenError(validated.error)
			return apiResponse({
				data: null,
				status: ResponseStatus.BAD_REQUEST,
				message: "Invalid data",
				errors: errors.fieldErrors,
			})
		}

		const equipment = await equipmentService.create(validated.data as Equipment)

		return apiResponse({
			data: equipment,
			status: ResponseStatus.CREATED,
			message: "Equipment created successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

export async function GET(req: NextRequest, params: any) {
	return hasAccess(
		PERMISSIONS.READ_EQUIPMENT.name,
		req,
		params,
		getAllEquipment,
	)
}

export async function POST(req: NextRequest, params: any) {
	return hasAccess(
		PERMISSIONS.CREATE_EQUIPMENT.name,
		req,
		params,
		createEquipment,
	)
}
