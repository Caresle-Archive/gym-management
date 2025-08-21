import { membershipService } from "@/application/services/membership.service"
import { ResponseStatus } from "@/constants/response-status"
import { membershipUpdateValidator } from "@/domain/validators/membership.validator"
import { apiResponse } from "@/helpers/api-response"
import { NextRequest } from "next/server"
import z from "zod"

interface MembershipParams {
	params: Promise<{ membership: string }>
}

export async function GET(_: NextRequest, { params }: MembershipParams) {
	try {
		const id = (await params).membership
		const membership = await membershipService.getById(id)

		return apiResponse({
			data: membership,
			status: ResponseStatus.OK,
			message: "Membership retrieved successfully",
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

export async function PUT(req: NextRequest, { params }: MembershipParams) {
	try {
		const id = (await params).membership
		const json = await req.json()

		const validated = membershipUpdateValidator.safeParse({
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

		const membership = await membershipService.update(validated.data)

		const status = membership ? ResponseStatus.OK : ResponseStatus.NOT_FOUND

		return apiResponse({
			data: membership,
			status,
			message: "Membership updated successfully",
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

export async function DELETE(_: NextRequest, { params }: MembershipParams) {
	try {
		const id = (await params).membership
		await membershipService.delete(id)

		return apiResponse({
			data: null,
			status: ResponseStatus.OK,
			message: "Memebership deleted successfully",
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
