import { fileService } from "@/application/serve/file.server"
import { ResponseStatus } from "@/constants/response-status"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { NextRequest } from "next/server"

export async function POST(req: NextRequest) {
	try {
		const formData = await req.formData()
		const file = formData.get("file") as File
		const clientId = formData.get("clientId") as string

		const fileUpload = await fileService.uploadClientFile(clientId, file)

		if (!fileUpload) {
			return apiResponse({
				data: null,
				status: ResponseStatus.BAD_REQUEST,
				message: "File upload failed",
			})
		}

		return apiResponse({
			data: fileUpload,
			status: ResponseStatus.OK,
			message: "File uploaded successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}
