import { subscriptionHistoryService } from "@/application/serve/subscription-history.server"
import { ResponseStatus } from "@/constants/response-status"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { NextRequest } from "next/server"

export async function GET(req: NextRequest) {
	try {
		const { clientId } = Object.fromEntries(req.nextUrl.searchParams)
		if (!clientId) {
			return apiResponse({
				data: null,
				status: ResponseStatus.BAD_REQUEST,
				message: "clientId is required",
			})
		}

		const history = await subscriptionHistoryService.getHistoryByClientId(
			clientId,
		)

		return apiResponse({
			data: history,
			status: ResponseStatus.OK,
			message: "Subscription history fetched successfully",
		})
	} catch (error) {
		console.error("Error fetching subscription history:", error)
		return generalErrorHandler(error)
	}
}
