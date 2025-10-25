import { invoiceService } from "@/application/serve/invoice.server"
import { PERMISSIONS } from "@/constants/permissions"
import { ResponseStatus } from "@/constants/response-status"
import { invoiceUpdateValidator } from "@/domain/validators/invoice.validator"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { hasAccess } from "@/helpers/has-access"
import { NextRequest } from "next/server"
import z from "zod"

interface InvoiceParams {
	params: Promise<{ invoice: string }>
}

const getInvoiceById = async (_: NextRequest, { params }: InvoiceParams) => {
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

const updateInvoice = async (req: NextRequest, { params }: InvoiceParams) => {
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

const deleteInvoice = async (_: NextRequest, { params }: InvoiceParams) => {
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

export async function GET(req: NextRequest, params: InvoiceParams) {
	return hasAccess(PERMISSIONS.READ_INVOICE.name, req, params, getInvoiceById)
}

export async function PUT(req: NextRequest, params: InvoiceParams) {
	return hasAccess(PERMISSIONS.UPDATE_INVOICE.name, req, params, updateInvoice)
}

export async function DELETE(req: NextRequest, params: InvoiceParams) {
	return hasAccess(PERMISSIONS.DELETE_INVOICE.name, req, params, deleteInvoice)
}
