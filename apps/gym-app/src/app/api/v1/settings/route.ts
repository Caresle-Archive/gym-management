import { settingsService } from "@/application/serve/settings.server"
import { PERMISSIONS } from "@/constants/permissions"
import { ResponseStatus } from "@/constants/response-status"
import { apiResponse } from "@/helpers/api-response"
import { hasAccess } from "@/helpers/has-access"
import { NextRequest } from "next/server"

const getAllSettings = async () => {
	try {
		const settings = await settingsService.getAll()
		return apiResponse({
			data: settings,
			message: "Settings retrieved successfully",
			status: ResponseStatus.OK,
		})
	} catch (error) {
		console.error(error)
		return apiResponse({
			data: null,
			message: "Error getting settings",
			status: ResponseStatus.INTERNAL_SERVER_ERROR,
		})
	}
}

const deleteAccount = async () => {
	try {
		await settingsService.deleteAccount()
		return apiResponse({
			data: null,
			message: "Account deleted successfully",
			status: ResponseStatus.OK,
		})
	} catch (error) {
		console.error(error)
		return apiResponse({
			data: null,
			message: "Error deleting account",
			status: ResponseStatus.INTERNAL_SERVER_ERROR,
		})
	}
}

export async function GET(req: NextRequest, params: any) {
	return hasAccess(PERMISSIONS.READ_SETTINGS.name, req, params, getAllSettings)
}

export async function DELETE(req: NextRequest, params: any) {
	return hasAccess(PERMISSIONS.DELETE_SETTINGS.name, req, params, deleteAccount)
}
