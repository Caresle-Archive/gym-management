import { subscriptionService } from "@/application/services/subscription.service"
import { ResponseStatus } from "@/constants/response-status"
import { subscriptionUpdateValidator } from "@/domain/validators/subscription.validator"
import { apiResponse } from "@/helpers/api-response"
import { NextRequest } from "next/server"
import z from "zod"

interface SubscriptionParams {
	params: Promise<{ subscription: string }>
}

export async function GET(_: NextRequest, { params }: SubscriptionParams) {
	try {
		const id = (await params).subscription

		const subscription = await subscriptionService.getById(id)

		return apiResponse({
			data: subscription,
			status: ResponseStatus.OK,
			message: "Subscription retrieved successfully",
		})
	} catch (error) {
		console.error(error)
		return apiResponse({
			data: null,
			status: ResponseStatus.INTERNAL_SERVER_ERROR,
			message: "Server error",
		})
	}
}

export async function PUT(req: NextRequest, { params }: SubscriptionParams) {
	try {
		const id = (await params).subscription
		const json = await req.json()

		const validated = subscriptionUpdateValidator.safeParse({
			...json,
			id,
		})

		if (!validated.success) {
			const errors = z.flattenError(validated.error)
			return apiResponse({
				data: null,
				status: ResponseStatus.BAD_REQUEST,
				message: "Invalid data",
				errors: errors.fieldErrors,
			})
		}

		const subscription = await subscriptionService.update(validated.data)

		const status = subscription ? ResponseStatus.OK : ResponseStatus.NOT_FOUND

		return apiResponse({
			data: subscription,
			status,
			message: "Subscription updated successfully",
		})
	} catch (error) {
		console.error(error)
		return apiResponse({
			data: null,
			status: ResponseStatus.INTERNAL_SERVER_ERROR,
			message: "Server error",
		})
	}
}

export async function DELETE(_: NextRequest, { params }: SubscriptionParams) {
	try {
		const id = (await params).subscription
		await subscriptionService.delete(id)

		return apiResponse({
			data: null,
			status: ResponseStatus.OK,
			message: "Subscription deleted successfully",
		})
	} catch (error) {
		console.error(error)
		return apiResponse({
			data: null,
			status: ResponseStatus.INTERNAL_SERVER_ERROR,
			message: "Server error",
		})
	}
}
