import { membershipService } from "@/application/services/membership.service"
import { ResponseStatus } from "@/constants/response-status"
import { Membership } from "@/domain/entities/membership"
import { membershipValidator } from "@/domain/validators/membership.validator"
import { apiResponse } from "@/helpers/api-response"
import { NextRequest } from "next/server"
import z from "zod"

export async function GET() {
	try {
		const memberships = await membershipService.getAll()

		return apiResponse({
			data: memberships,
			status: ResponseStatus.OK,
			message: "Memberships retrieved successfully",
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

		const membership = membershipService.create(validated.data as Membership)

		return apiResponse({
			data: membership,
			status: ResponseStatus.CREATED,
			message: "Membership created successfully",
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
