import { equipmentHistoryService } from "@/application/serve/equipment-history.server"
import { ResponseStatus } from "@/constants/response-status"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { NextRequest } from "next/server"

interface EquipmentHistoryParams {
	params: Promise<{ equipment: string; history: string }>
}

export async function DELETE(
	_: NextRequest,
	{ params }: EquipmentHistoryParams,
) {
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
