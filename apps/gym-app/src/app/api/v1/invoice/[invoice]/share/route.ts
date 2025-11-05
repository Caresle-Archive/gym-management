import { invoiceFacade } from "@/application/facades/invoice-share.facade"
import { clientService } from "@/application/serve/client.server"
import { invoiceService } from "@/application/serve/invoice.server"
import { PERMISSIONS } from "@/constants/permissions"
import { ResponseStatus } from "@/constants/response-status"
import {
	shareMediaOptions,
	shareMediaOptionsMap,
} from "@/constants/shareMediaOptions"
import { invoiceShare } from "@/domain/validators/invoice.validator"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { hasAccess } from "@/helpers/has-access"
import { NextRequest } from "next/server"
import z from "zod"

interface InvoiceParams {
	params: Promise<{ invoice: string }>
}

const shareInvoice = async (req: NextRequest, { params }: InvoiceParams) => {
	try {
		const id = (await params).invoice
		const json = await req.json()

		const validated = invoiceShare.safeParse(json)

		if (!validated.success) {
			const errors = z.flattenError(validated.error).fieldErrors
			return apiResponse({
				data: null,
				message: "Validation errors",
				status: ResponseStatus.BAD_REQUEST,
				errors,
			})
		}

		const invoice = await invoiceService.getById(id)
		if (!invoice) {
			return apiResponse({
				data: null,
				message: "Invoice not found",
				status: ResponseStatus.NOT_FOUND,
			})
		}

		const client = await clientService.getById(invoice.clientId)
		if (!client) {
			return apiResponse({
				data: null,
				message: "Client not found",
				status: ResponseStatus.NOT_FOUND,
			})
		}

		const recipient =
			validated.data.media === shareMediaOptionsMap.email.type
				? client.email
				: client.phone

		if (!recipient) {
			return apiResponse({
				data: null,
				message: `Client does not have a valid ${validated.data.media} to send the invoice`,
				status: ResponseStatus.BAD_REQUEST,
			})
		}

		const result = await invoiceFacade.shareInvoice({
			templateId: "1",
			invoice,
			recipient,
			mediaType: validated.data.media,
		})

		if (result instanceof Error) {
			return apiResponse({
				data: null,
				message: result.message,
				status: ResponseStatus.INTERNAL_SERVER_ERROR,
			})
		}

		return apiResponse({
			data: result,
			message: "Invoice shared successfully",
			status: ResponseStatus.OK,
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

export async function POST(req: NextRequest, params: InvoiceParams) {
	return hasAccess(PERMISSIONS.READ_INVOICE.name, req, params, shareInvoice)
}
