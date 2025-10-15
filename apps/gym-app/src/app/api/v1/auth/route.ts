import { ResponseStatus } from "@/constants/response-status"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { NextRequest } from "next/server"

export async function POST(req: NextRequest) {
	try {
		const json = await req.json()
		return apiResponse({
			data: json,
			status: ResponseStatus.OK,
			message: "Auth route works",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}
