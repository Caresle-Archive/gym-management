import { authService } from "@/application/serve/auth.server"
import { ResponseStatus } from "@/constants/response-status"
import { userValidator } from "@/domain/validators/auth.validator"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { NextRequest } from "next/server"
import z from "zod"

export async function POST(req: NextRequest) {
	try {
		const json = await req.json()

		const validated = userValidator.safeParse(json)

		if (!validated.success) {
			const errors = z.flattenError(validated.error)

			return apiResponse({
				data: null,
				status: ResponseStatus.BAD_REQUEST,
				message: "Invalid data",
				errors: errors.fieldErrors,
			})
		}

		await authService.createUser({
			...validated.data,
			createdAt: null,
			updatedAt: null,
		})

		return apiResponse({
			data: validated.data,
			status: ResponseStatus.OK,
			message: "User data is valid",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}
