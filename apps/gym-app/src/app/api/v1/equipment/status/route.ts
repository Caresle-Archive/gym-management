import { equipmentService } from "@/application/serve/equipment.server"
import { PERMISSIONS } from "@/constants/permissions"
import { ResponseStatus } from "@/constants/response-status"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { hasAccess } from "@/helpers/has-access"
import { NextRequest } from "next/server"

const getEquipmentStatusCounts = async () => {
	try {
		const data = await equipmentService.getStatusCounts()

		return apiResponse({
			status: ResponseStatus.OK,
			data,
			message: "Equipment status counts retrieved successfully",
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
		getEquipmentStatusCounts,
	)
}
