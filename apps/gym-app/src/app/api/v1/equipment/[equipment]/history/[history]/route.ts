import { equipmentHistoryService } from "@/application/serve/equipment-history.server"
import { PERMISSIONS } from "@/constants/permissions"
import { ResponseStatus } from "@/constants/response-status"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { hasAccess } from "@/helpers/has-access"
import { NextRequest } from "next/server"

interface EquipmentHistoryParams {
	params: Promise<{ equipment: string; history: string }>
}

const deleteEquipmentHistory = async (
	_: NextRequest,
	{ params }: EquipmentHistoryParams,
) => {
	try {
		const { history } = await params
		await equipmentHistoryService.deleteHistory(history)

		return apiResponse({
			data: null,
			status: ResponseStatus.OK,
			message: "Equipment history deleted successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

export async function DELETE(req: NextRequest, params: EquipmentHistoryParams) {
	return hasAccess(
		PERMISSIONS.DELETE_EQUIPMENT_MAINTENANCE.name,
		req,
		params,
		deleteEquipmentHistory,
	)
}
