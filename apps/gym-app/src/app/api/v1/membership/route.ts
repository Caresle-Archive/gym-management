import { membershipService } from "@/application/serve/membership.server"
import { PERMISSIONS } from "@/constants/permissions"
import { ResponseStatus } from "@/constants/response-status"
import { Membership } from "@/domain/entities/membership"
import { membershipValidator } from "@/domain/validators/membership.validator"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { hasAccess } from "@/helpers/has-access"
import { NextRequest } from "next/server"
import z from "zod"

const getPlans = async () => {
	try {
		const memberships = await membershipService.getAll()

		return apiResponse({
			data: memberships,
			status: ResponseStatus.OK,
			message: "Memberships retrieved successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

const createPlan = async (req: NextRequest) => {
	try {
		const json = await req.json()

		const validated = membershipValidator.safeParse(json)

		if (!validated.success) {
			const errors = z.flattenError(validated.error)
			return apiResponse({
				data: null,
				status: ResponseStatus.BAD_REQUEST,
				message: "Invalid data",
				errors: errors.fieldErrors,
			})
		}

		const membership = await membershipService.create(
			validated.data as Membership,
		)

		return apiResponse({
			data: membership,
			status: ResponseStatus.CREATED,
			message: "Membership created successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

export async function GET(req: NextRequest) {
	return hasAccess(PERMISSIONS.READ_MEMBERSHIP.name, req, null, getPlans)
}

export async function POST(req: NextRequest) {
	return hasAccess(PERMISSIONS.CREATE_MEMBERSHIP.name, req, null, createPlan)
}
