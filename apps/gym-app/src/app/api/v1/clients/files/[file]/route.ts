import { fileService } from "@/application/serve/file.server"
import { PERMISSIONS } from "@/constants/permissions"
import { ResponseStatus } from "@/constants/response-status"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { hasAccess } from "@/helpers/has-access"
import { NextRequest } from "next/server"

interface FileParams {
	params: Promise<{ file: string }>
}

const deleteFileById = async (_: NextRequest, { params }: FileParams) => {
	try {
		const fileId = (await params).file
		const deleted = await fileService.deleteClientFile(fileId)
		return apiResponse({
			data: deleted,
			status: deleted ? ResponseStatus.OK : ResponseStatus.NOT_FOUND,
			message: deleted ? "File deleted successfully" : "File not found",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

export async function DELETE(_: NextRequest, { params }: FileParams) {
	return hasAccess(PERMISSIONS.DELETE_CLIENT.name, _, params, deleteFileById)
}
