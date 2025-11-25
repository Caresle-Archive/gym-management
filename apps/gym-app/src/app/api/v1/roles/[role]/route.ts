import { rolesService } from "@/application/serve/roles.server"
import { ResponseStatus } from "@/constants/response-status"
import { roleValidator } from "@/domain/validators/role.validator"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { NextRequest } from "next/server"
import z from "zod"

interface RolesParams {
	params: Promise<{ role: string }>
}

export async function GET(_: NextRequest, { params }: RolesParams) {
	try {
		const id = (await params).role
		const role = await rolesService.getRoleById(id)
		return apiResponse({
			status: ResponseStatus.OK,
			message: "Roles retrieved successfully",
			data: role,
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

export async function PUT(req: NextRequest, { params }: RolesParams) {
	try {
		const id = (await params).role
		const json = await req.json()

		const validated = roleValidator.safeParse(json)

		if (!validated.success) {
			const errors = z.flattenError(validated.error).fieldErrors
			return apiResponse({
				status: ResponseStatus.BAD_REQUEST,
				message: "Invalid role data",
				data: null,
				errors,
			})
		}

		// TODO: CHeck the permissions field
		const updatedRole = await rolesService.updateRole({
			...validated.data,
			id,
			permissions: [],
		})
		return apiResponse({
			status: ResponseStatus.OK,
			message: "Role updated successfully",
			data: updatedRole,
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

export async function DELETE(_: NextRequest, { params }: RolesParams) {
	try {
		const id = (await params).role
		await rolesService.deleteRole(id)
		return apiResponse({
			status: ResponseStatus.OK,
			message: "Role deleted successfully",
			data: null,
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}
