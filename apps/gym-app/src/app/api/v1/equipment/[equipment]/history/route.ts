import { equipmentHistoryService } from "@/application/serve/equipment-history.server"
import { equipmentService } from "@/application/serve/equipment.server"
import { PERMISSIONS } from "@/constants/permissions"
import { ResponseStatus } from "@/constants/response-status"
import { equipmentHistoryValidator } from "@/domain/validators/equipment.validator"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { hasAccess } from "@/helpers/has-access"
import { NextRequest } from "next/server"
import z from "zod"

interface EquipmentParams {
	params: Promise<{ equipment: string }>
}

const getEquipmentHistory = async (
	_: NextRequest,
	{ params }: EquipmentParams,
) => {
	try {
		const id = (await params).equipment
		const equipment = await equipmentService.getById(id)

		if (!equipment) {
			return apiResponse({
				data: null,
				status: ResponseStatus.NOT_FOUND,
				message: "Equipment not found",
			})
		}

		const history = await equipmentHistoryService.getHistoryByEquipmentName(
			equipment?.name || "",
		)

		return apiResponse({
			data: history,
			status: ResponseStatus.OK,
			message: "Equipment retrieved successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

const createEquipmentHistory = async (
	req: NextRequest,
	{ params }: EquipmentParams,
) => {
	try {
		const { equipment: equipmentId } = await params
		const json = await req.json()

		const validation = equipmentHistoryValidator.safeParse({
			...json,
			equipmentId,
		})

		if (!validation.success) {
			const errors = z.flattenError(validation.error).fieldErrors
			return apiResponse({
				data: null,
				status: ResponseStatus.BAD_REQUEST,
				message: "Invalid data",
				errors,
			})
		}

		await equipmentHistoryService.createHistory({ ...validation.data, id: "" })

		return apiResponse({
			data: null,
			status: ResponseStatus.OK,
			message: "Equipment history created successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

export async function GET(req: NextRequest, params: EquipmentParams) {
	return hasAccess(
		PERMISSIONS.READ_EQUIPMENT_MAINTENANCE.name,
		req,
		params,
		getEquipmentHistory,
	)
}

export async function POST(req: NextRequest, params: EquipmentParams) {
	return hasAccess(
		PERMISSIONS.CREATE_EQUIPMENT_MAINTENANCE.name,
		req,
		params,
		createEquipmentHistory,
	)
}
