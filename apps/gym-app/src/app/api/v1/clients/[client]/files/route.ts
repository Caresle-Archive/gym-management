import { fileService } from "@/application/serve/file.server"
import { ResponseStatus } from "@/constants/response-status"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { NextRequest } from "next/server"

interface ClientParams {
	params: Promise<{ client: string }>
}

export async function GET(_: NextRequest, { params }: ClientParams) {
	try {
		const id = (await params).client
		const files = await fileService.getFilesByClientId(id)

		return apiResponse({
			data: files,
			status: ResponseStatus.OK,
			message: "Client files retrieved successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}
