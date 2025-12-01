import { authService } from "@/application/serve/auth.server"
import { ResponseStatus } from "@/constants/response-status"
import { userValidator } from "@/domain/validators/auth.validator"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { NextRequest } from "next/server"
import z from "zod"

export async function GET() {
	try {
		const users = await authService.getAllUsers()

		return apiResponse({
			data: users,
			status: ResponseStatus.OK,
			message: "Users retrieved successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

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

export async function PUT(req: NextRequest) {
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

		if (!json.id) {
			return apiResponse({
				data: null,
				status: ResponseStatus.BAD_REQUEST,
				message: "User ID is required",
			})
		}

		await authService.updateUser({
			...validated.data,
			createdAt: null,
			updatedAt: null,
			id: json.id,
		})

		return apiResponse({
			data: validated.data,
			status: ResponseStatus.OK,
			message: "User updated successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

export async function DELETE(req: NextRequest) {
	try {
		const json = await req.json()
		const { username, password } = json

		const deleted = await authService.deleteAccount(username, password)

		if (!deleted) {
			return apiResponse({
				data: null,
				status: ResponseStatus.FORBIDDEN,
				message: "Invalid credentials",
			})
		}

		return apiResponse({
			data: null,
			status: ResponseStatus.OK,
			message: "Account deleted successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}
