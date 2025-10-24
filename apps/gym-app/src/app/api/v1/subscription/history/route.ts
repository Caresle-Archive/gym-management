import { subscriptionHistoryService } from "@/application/serve/subscription-history.server"
import { PERMISSIONS } from "@/constants/permissions"
import { ResponseStatus } from "@/constants/response-status"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { hasAccess } from "@/helpers/has-access"
import { NextRequest } from "next/server"

const getSubscriptionHistory = async (req: NextRequest) => {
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

export async function GET(req: NextRequest) {
	return hasAccess(
		PERMISSIONS.READ_SUBSCRIPTIONS.name,
		req,
		null,
		getSubscriptionHistory,
	)
}
