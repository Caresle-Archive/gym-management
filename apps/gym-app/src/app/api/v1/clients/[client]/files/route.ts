import { fileService } from "@/application/serve/file.server"
import { PERMISSIONS } from "@/constants/permissions"
import { ResponseStatus } from "@/constants/response-status"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { hasAccess } from "@/helpers/has-access"
import { NextRequest } from "next/server"

interface ClientParams {
	params: Promise<{ client: string }>
}

const getFilesByClientId = async (_: NextRequest, { params }: ClientParams) => {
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

export async function GET(_: NextRequest, { params }: ClientParams) {
	return hasAccess(PERMISSIONS.READ_CLIENT.name, _, params, getFilesByClientId)
}
