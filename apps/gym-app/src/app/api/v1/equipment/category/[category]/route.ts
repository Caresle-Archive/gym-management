import { equipmentCategoryService } from "@/application/serve/equipment-category.server"
import { PERMISSIONS } from "@/constants/permissions"
import { ResponseStatus } from "@/constants/response-status"
import { equipmentCategoryValidator } from "@/domain/validators/equipment.validator"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { hasAccess } from "@/helpers/has-access"
import { NextRequest } from "next/server"
import z from "zod"

interface EquipmentCategoryParams {
	params: Promise<{ category: string }>
}

const getEquipmentCategoryById = async (
	_: NextRequest,
	{ params }: EquipmentCategoryParams,
) => {
	try {
		const id = (await params).category
		const equipmentCategory = await equipmentCategoryService.getById(id)

		return apiResponse({
			data: equipmentCategory,
			status: ResponseStatus.OK,
			message: "Equipment category retrieved successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

const updateEquipmentCategory = async (
	req: NextRequest,
	{ params }: EquipmentCategoryParams,
) => {
	try {
		const id = (await params).category
		const json = await req.json()

		const validated = equipmentCategoryValidator.safeParse({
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

		const equipmentCategory = await equipmentCategoryService.update(
			validated.data,
		)

		const status = equipmentCategory
			? ResponseStatus.OK
			: ResponseStatus.NOT_FOUND

		return apiResponse({
			data: equipmentCategory,
			status,
			message: "Equipment category updated successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

const deleteEquipmentCategory = async (
	_: NextRequest,
	{ params }: EquipmentCategoryParams,
) => {
	try {
		const id = (await params).category
		await equipmentCategoryService.delete(id)

		return apiResponse({
			data: null,
			status: ResponseStatus.OK,
			message: "Equipment category deleted successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

export async function GET(req: NextRequest, params: EquipmentCategoryParams) {
	return hasAccess(
		PERMISSIONS.READ_EQUIPMENT_CATEGORY.name,
		req,
		params,
		getEquipmentCategoryById,
	)
}

export async function PUT(req: NextRequest, params: EquipmentCategoryParams) {
	return hasAccess(
		PERMISSIONS.UPDATE_EQUIPMENT_CATEGORY.name,
		req,
		params,
		updateEquipmentCategory,
	)
}

export async function DELETE(
	req: NextRequest,
	params: EquipmentCategoryParams,
) {
	return hasAccess(
		PERMISSIONS.DELETE_EQUIPMENT_CATEGORY.name,
		req,
		params,
		deleteEquipmentCategory,
	)
}
