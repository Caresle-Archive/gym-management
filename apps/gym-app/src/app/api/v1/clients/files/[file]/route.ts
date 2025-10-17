import { fileService } from "@/application/serve/file.server"
import { ResponseStatus } from "@/constants/response-status"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { NextRequest } from "next/server"

interface FileParams {
	params: Promise<{ file: string }>
}

export async function DELETE(_: NextRequest, { params }: FileParams) {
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
