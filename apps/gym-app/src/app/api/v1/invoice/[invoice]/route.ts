import { invoiceService } from "@/application/serve/invoice.server"
import { ResponseStatus } from "@/constants/response-status"
import { invoiceUpdateValidator } from "@/domain/validators/invoice.validator"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { NextRequest } from "next/server"
import z from "zod"

interface InvoiceParams {
	params: Promise<{ invoice: string }>
}

export async function GET(_: NextRequest, { params }: InvoiceParams) {
	try {
		const id = (await params).invoice
		const invoice = await invoiceService.getById(id)

		return apiResponse({
			data: invoice,
			status: ResponseStatus.OK,
			message: "Invoice retrieved successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

export async function PUT(req: NextRequest, { params }: InvoiceParams) {
	try {
		const id = (await params).invoice
		const json = await req.json()

		const validated = invoiceUpdateValidator.safeParse({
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

		const invoice = await invoiceService.update(validated.data)

		const status = invoice ? ResponseStatus.OK : ResponseStatus.NOT_FOUND

		return apiResponse({
			data: invoice,
			status,
			message: "Invoice updated successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

export async function DELETE(_: NextRequest, { params }: InvoiceParams) {
	try {
		const id = (await params).invoice
		await invoiceService.delete(id)

		return apiResponse({
			data: null,
			status: ResponseStatus.OK,
			message: "Invoice deleted successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}
