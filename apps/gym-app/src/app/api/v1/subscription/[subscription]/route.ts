import { subscriptionService } from "@/application/serve/subscription.server"
import { PERMISSIONS } from "@/constants/permissions"
import { ResponseStatus } from "@/constants/response-status"
import { Subscription } from "@/domain/entities/subscription"
import { subscriptionUpdateValidator } from "@/domain/validators/subscription.validator"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { hasAccess } from "@/helpers/has-access"
import { NextRequest } from "next/server"
import z from "zod"

interface SubscriptionParams {
	params: Promise<{ subscription: string }>
}

const getSubscriptionById = async (
	_: NextRequest,
	{ params }: SubscriptionParams,
) => {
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
		return generalErrorHandler(error)
	}
}

const updateSubscription = async (
	req: NextRequest,
	{ params }: SubscriptionParams,
) => {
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

		const subscription = await subscriptionService.update(
			validated.data as Subscription,
		)

		const status = subscription ? ResponseStatus.OK : ResponseStatus.NOT_FOUND

		return apiResponse({
			data: subscription,
			status,
			message: "Subscription updated successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

const deleteSubscription = async (
	_: NextRequest,
	{ params }: SubscriptionParams,
) => {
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
		return generalErrorHandler(error)
	}
}

export async function GET(_: NextRequest, { params }: SubscriptionParams) {
	return hasAccess(
		PERMISSIONS.READ_SUBSCRIPTIONS.name,
		_,
		params,
		getSubscriptionById,
	)
}

export async function PUT(req: NextRequest, { params }: SubscriptionParams) {
	return hasAccess(
		PERMISSIONS.UPDATE_SUBSCRIPTIONS.name,
		req,
		params,
		updateSubscription,
	)
}

export async function DELETE(_: NextRequest, { params }: SubscriptionParams) {
	return hasAccess(
		PERMISSIONS.DELETE_SUBSCRIPTIONS.name,
		_,
		params,
		deleteSubscription,
	)
}
