import { invoiceService } from "@/application/serve/invoice.server"
import { PERMISSIONS } from "@/constants/permissions"
import { ResponseStatus } from "@/constants/response-status"
import { Invoice } from "@/domain/entities/invoice"
import { invoiceValidator } from "@/domain/validators/invoice.validator"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { hasAccess } from "@/helpers/has-access"
import { NextRequest } from "next/server"
import z from "zod"

const getAllInvoices = async () => {
	try {
		const invoices = await invoiceService.getAll()

		return apiResponse({
			data: invoices,
			status: ResponseStatus.OK,
			message: "Invoices retrieved successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

const createInvoice = async (req: NextRequest) => {
	try {
		const json = await req.json()

		const validated = invoiceValidator.safeParse(json)

		if (!validated.success) {
			const errors = z.flattenError(validated.error)
			return apiResponse({
				data: null,
				status: ResponseStatus.BAD_REQUEST,
				message: "Invalid data",
				errors: errors.fieldErrors,
			})
		}

		const invoice = await invoiceService.create(validated.data as Invoice)

		return apiResponse({
			data: invoice,
			status: ResponseStatus.CREATED,
			message: "Invoice created successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

export async function GET(req: NextRequest, params: any) {
	return hasAccess(PERMISSIONS.READ_INVOICE.name, req, params, getAllInvoices)
}

export async function POST(req: NextRequest, params: any) {
	return hasAccess(PERMISSIONS.CREATE_INVOICE.name, req, params, createInvoice)
}
