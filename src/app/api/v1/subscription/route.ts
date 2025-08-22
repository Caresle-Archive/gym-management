import { subscriptionService } from "@/application/services/subscription.service"
import { ResponseStatus } from "@/constants/response-status"
import { Subscription } from "@/domain/entities/subscription"
import { subscriptionValidator } from "@/domain/validators/subscription.validator"
import { apiResponse } from "@/helpers/api-response"
import { NextRequest } from "next/server"
import z from "zod"

export async function GET() {
	try {
		const subscriptions = await subscriptionService.getAll()
		return apiResponse({
			data: subscriptions,
			status: ResponseStatus.OK,
			message: "Subscriptions retrieved successfully",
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

export async function POST(req: NextRequest) {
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

		const subscription = subscriptionService.create(
			validated.data as Subscription,
		)

		return apiResponse({
			data: subscription,
			status: ResponseStatus.CREATED,
			message: "Subscription created successfully",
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
