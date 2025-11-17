import { templateService } from "@/application/serve/template.server"
import { ResponseStatus } from "@/constants/response-status"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { NextRequest } from "next/server"

export async function GET() {
	try {
		const data = await templateService.getAllTemplates()

		return apiResponse({
			data,
			status: ResponseStatus.OK,
			message: "Templates retrieved successfully",
		})
	} catch (error) {
		console.error("Error handling GET /v1/templates request:", error)
		return generalErrorHandler(error)
	}
}

export async function POST(req: NextRequest) {
	try {
		throw new Error("Method not implemented.")
	} catch (error) {
		console.error("Error handling POST /v1/templates request:", error)
		return generalErrorHandler(error)
	}
}
