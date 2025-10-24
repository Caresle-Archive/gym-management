import { equipmentService } from "@/application/serve/equipment.server"
import { PERMISSIONS } from "@/constants/permissions"
import { ResponseStatus } from "@/constants/response-status"
import { equipmentUpdateValidator } from "@/domain/validators/equipment.validator"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { hasAccess } from "@/helpers/has-access"
import { NextRequest } from "next/server"
import z from "zod"

interface EquipmentParams {
	params: Promise<{ equipment: string }>
}

const getEquipmentById = async (
	_: NextRequest,
	{ params }: EquipmentParams,
) => {
	try {
		const id = (await params).equipment
		const equipment = await equipmentService.getById(id)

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

const updateEquipment = async (
	req: NextRequest,
	{ params }: EquipmentParams,
) => {
	try {
		const id = (await params).equipment
		const json = await req.json()

		const validated = equipmentUpdateValidator.safeParse({
			...json,
			id,
		})

		if (!validated.success) {
			const errors = z.flattenError(validated.error)
			return apiResponse({
				data: null,
				status: ResponseStatus.BAD_REQUEST,
				message: "Invalid data",
				errors: errors.fieldErrors,
			})
		}

		const equipment = await equipmentService.update(validated.data)

		const status = equipment ? ResponseStatus.OK : ResponseStatus.NOT_FOUND

		return apiResponse({
			data: equipment,
			status,
			message: "Equipment updated successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

const deleteEquipment = async (_: NextRequest, { params }: EquipmentParams) => {
	try {
		const id = (await params).equipment
		await equipmentService.delete(id)

		return apiResponse({
			data: null,
			status: ResponseStatus.OK,
			message: "Equipment deleted successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

export async function GET(req: NextRequest, params: EquipmentParams) {
	return hasAccess(
		PERMISSIONS.READ_EQUIPMENT.name,
		req,
		params,
		getEquipmentById,
	)
}

export async function PUT(req: NextRequest, params: EquipmentParams) {
	return hasAccess(
		PERMISSIONS.UPDATE_EQUIPMENT.name,
		req,
		params,
		updateEquipment,
	)
}

export async function DELETE(req: NextRequest, params: EquipmentParams) {
	return hasAccess(
		PERMISSIONS.DELETE_EQUIPMENT.name,
		req,
		params,
		deleteEquipment,
	)
}
