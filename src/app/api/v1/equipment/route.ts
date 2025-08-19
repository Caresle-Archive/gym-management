import { equipmentService } from "@/application/services/equipment.service"
import { ResponseStatus } from "@/constants/response-status"
import { Equipment } from "@/domain/entities/equipment"
import { equipmentValidator } from "@/domain/validators/equipment.validator"
import { apiResponse } from "@/helpers/api-response"
import { NextRequest } from "next/server"
import z from "zod"

export async function GET() {
	try {
		const equipment = await equipmentService.getAll()

		return apiResponse({
			data: equipment,
			status: ResponseStatus.OK,
			message: "Equipment retrieved successfully",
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

		const equipment = equipmentService.create(validated.data as Equipment)

		return apiResponse({
			data: equipment,
			status: ResponseStatus.CREATED,
			message: "Equipment created successfully",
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
