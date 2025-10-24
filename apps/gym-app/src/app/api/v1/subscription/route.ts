import { subscriptionService } from "@/application/serve/subscription.server"
import { PERMISSIONS } from "@/constants/permissions"
import { ResponseStatus } from "@/constants/response-status"
import { Subscription } from "@/domain/entities/subscription"
import { subscriptionValidator } from "@/domain/validators/subscription.validator"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { hasAccess } from "@/helpers/has-access"
import { NextRequest } from "next/server"
import z from "zod"

const getSubscriptions = async (req: NextRequest) => {
	try {
		const { clientId } = Object.fromEntries(req.nextUrl.searchParams)

		if (clientId) {
			const subscriptions = await subscriptionService.getAllByClientId(clientId)
			return apiResponse({
				data: subscriptions,
				status: ResponseStatus.OK,
				message: "Subscriptions by client retrieved successfully",
			})
		}

		const subscriptions = await subscriptionService.getAll()
		return apiResponse({
			data: subscriptions,
			status: ResponseStatus.OK,
			message: "Subscriptions retrieved successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

const createSubscription = async (req: NextRequest) => {
	try {
		const json = await req.json()

		const validated = subscriptionValidator.safeParse(json)

		if (!validated.success) {
			const errors = z.flattenError(validated.error)
			console.error(errors)
			return apiResponse({
				data: null,
				status: ResponseStatus.BAD_REQUEST,
				message: "Invalid data",
				errors: errors.fieldErrors,
			})
		}

		const subscription = await subscriptionService.create(
			validated.data as Subscription,
		)

		return apiResponse({
			data: subscription,
			status: ResponseStatus.CREATED,
			message: "Subscription created successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

export async function GET(req: NextRequest) {
	return hasAccess(
		PERMISSIONS.READ_SUBSCRIPTIONS.name,
		req,
		null,
		getSubscriptions,
	)
}

export async function POST(req: NextRequest) {
	return hasAccess(
		PERMISSIONS.CREATE_SUBSCRIPTIONS.name,
		req,
		null,
		createSubscription,
	)
}
