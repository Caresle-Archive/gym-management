import { rolesService } from "@/application/serve/roles.server"
import { ResponseStatus } from "@/constants/response-status"
import { roleValidator } from "@/domain/validators/role.validator"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { NextRequest } from "next/server"
import z from "zod"

export async function GET() {
	try {
		const roles = await rolesService.getAllRoles()
		return apiResponse({
			status: ResponseStatus.OK,
			message: "Roles retrieved successfully",
			data: roles,
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

export async function POST(req: NextRequest) {
	try {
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
		const createdRole = await rolesService.createRole({
			...validated.data,
			id: "",
			permissions: [],
		})
		return apiResponse({
			status: ResponseStatus.OK,
			message: "Role created successfully",
			data: createdRole,
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}
