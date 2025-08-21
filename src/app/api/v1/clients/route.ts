import { clientService } from "@/application/services/client.service"
import { ResponseStatus } from "@/constants/response-status"
import { clientValidator } from "@/domain/validators/client.validator"
import { apiResponse } from "@/helpers/api-response"
import { NextRequest } from "next/server"
import { z } from "zod"

export async function GET() {
	try {
		const clients = await clientService.getAll()

		return apiResponse({
			data: clients,
			status: ResponseStatus.OK,
			message: "Clients retrieved successfully",
		})
	} catch (error) {
		console.error(error)
	}
}

export async function POST(req: NextRequest) {
	try {
		const json = await req.json()

		const validated = clientValidator.safeParse(json)

		if (!validated.success) {
			const errors = z.flattenError(validated.error)
			return apiResponse({
				data: null,
				status: ResponseStatus.BAD_REQUEST,
				message: "Invalid data",
				errors: errors.fieldErrors,
			})
		}

		const client = await clientService.create({
			...validated.data,
			id: `temp-${Date.now()}`,
		})

		return apiResponse({
			data: client,
			status: ResponseStatus.OK,
			message: "Client created successfully",
		})
	} catch (error) {
		console.log(error)

		return apiResponse({
			data: null,
			status: ResponseStatus.INTERNAL_SERVER_ERROR,
			message: "Server error",
		})
	}
}
