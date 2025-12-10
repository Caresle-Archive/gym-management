import { invoiceService } from "@/application/serve/invoice.server"
import { storageService } from "@/application/serve/storage.server"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { NextRequest } from "next/server"

interface InvoiceParams {
	params: Promise<{ invoice: string }>
}

export async function GET(_: NextRequest, { params }: InvoiceParams) {
	try {
		const invoiceId = (await params).invoice

		const invoice = await invoiceService.getById(invoiceId)

		if (!invoice) {
			return apiResponse({
				data: null,
				status: 404,
				message: "Invoice not found",
			})
		}

		if (!invoice.filePath) {
			throw new Error("Invoice file path is missing")
		}

		const fileBuffer = await storageService.getFileBuffer(invoice.filePath)

		if (!fileBuffer) {
			throw new Error("Could not retrieve invoice file")
		}

		const uint8Array = new Uint8Array(fileBuffer)

		return new Response(uint8Array, {
			status: 200,
			headers: {
				"Content-Type": "application/pdf",
				"Content-Disposition": `attachment; filename="invoice-${invoice.id}.pdf"`,
				"Content-Length": fileBuffer.length.toString(),
			},
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}
