import { clientService } from "@/application/serve/client.server"
import { PERMISSIONS } from "@/constants/permissions"
import { ResponseStatus } from "@/constants/response-status"
import { clientValidator } from "@/domain/validators/client.validator"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { hasAccess } from "@/helpers/has-access"
import { NextRequest } from "next/server"
import { z } from "zod"

const getAllClients = async () => {
	try {
		const clients = await clientService.getAll()

		return apiResponse({
			data: clients,
			status: ResponseStatus.OK,
			message: "Clients retrieved successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

const createClient = async (req: NextRequest) => {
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
		console.error(error)
		return generalErrorHandler(error)
	}
}

export async function GET(req: NextRequest, params: any) {
	return hasAccess(PERMISSIONS.READ_CLIENT.name, req, params, getAllClients)
}

export async function POST(req: NextRequest, params: any) {
	return hasAccess(PERMISSIONS.CREATE_CLIENT.name, req, params, createClient)
}
