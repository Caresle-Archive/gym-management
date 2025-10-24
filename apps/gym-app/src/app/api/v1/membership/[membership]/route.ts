import { membershipService } from "@/application/serve/membership.server"
import { PERMISSIONS } from "@/constants/permissions"
import { ResponseStatus } from "@/constants/response-status"
import { membershipUpdateValidator } from "@/domain/validators/membership.validator"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { hasAccess } from "@/helpers/has-access"
import { NextRequest } from "next/server"
import z from "zod"

interface MembershipParams {
	params: Promise<{ membership: string }>
}

const getPlansById = async (_: NextRequest, { params }: MembershipParams) => {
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
		return generalErrorHandler(error)
	}
}

const updatePlan = async (req: NextRequest, { params }: MembershipParams) => {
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
		return generalErrorHandler(error)
	}
}

const deletePlan = async (_: NextRequest, { params }: MembershipParams) => {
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
		return generalErrorHandler(error)
	}
}

export async function GET(_: NextRequest, { params }: MembershipParams) {
	return hasAccess(PERMISSIONS.READ_MEMBERSHIP.name, _, params, getPlansById)
}

export async function PUT(req: NextRequest, { params }: MembershipParams) {
	return hasAccess(PERMISSIONS.UPDATE_MEMBERSHIP.name, req, params, updatePlan)
}

export async function DELETE(_: NextRequest, { params }: MembershipParams) {
	return hasAccess(PERMISSIONS.DELETE_MEMBERSHIP.name, _, params, deletePlan)
}
