import { clientService } from "@/application/services/client.service"
import { ResponseStatus } from "@/constants/response-status"
import { clientUpdateValidator } from "@/domain/validators/client.validator"
import { apiResponse } from "@/helpers/api-response"
import { ClientMapper } from "@/infrastructure/mappers/client.mapper"
import { NextRequest } from "next/server"
import z from "zod"

interface ClientParams {
	params: Promise<{ client: string }>
}

export async function GET(_: NextRequest, { params }: ClientParams) {
	try {
		const id = (await params).client
		const client = await clientService.getById(id)

		return apiResponse({
			data: client,
			status: ResponseStatus.OK,
			message: "Client retrieved successfully",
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

export async function PUT(req: NextRequest, { params }: ClientParams) {
	try {
		const id = (await params).client
		const json = await req.json()

		const validated = clientUpdateValidator.safeParse({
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

		const client = ClientMapper.fromJson({ ...validated.data, id })

		const newClient = await clientService.update(client)

		const status =
			newClient === null ? ResponseStatus.NOT_FOUND : ResponseStatus.OK

		return apiResponse({
			data: newClient,
			status,
			message: "Client updated successfully",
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

export async function DELETE(_: NextRequest, { params }: ClientParams) {
	try {
		const id = (await params).client
		await clientService.delete(id)

		return apiResponse({
			data: null,
			status: ResponseStatus.OK,
			message: "Client deleted successfully",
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
