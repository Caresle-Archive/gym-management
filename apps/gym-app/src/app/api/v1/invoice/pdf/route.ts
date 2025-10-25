import { invoiceFacade } from "@/application/facades/invoice-share.facade"
import { PERMISSIONS } from "@/constants/permissions"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { hasAccess } from "@/helpers/has-access"
import { NextRequest } from "next/server"

const generateInvoicePDF = async (req: NextRequest) => {
	try {
		const pdf = await invoiceFacade.generatePDFByTemplate("template-id-123")

		if (pdf instanceof Error) {
			return Response.json({ error: pdf.message }, { status: 500 })
		}

		return new Response(new Uint8Array(pdf), {
			status: 200,
			headers: {
				"Content-Type": "application/pdf",
				"Content-Disposition": "attachment; filename=sample.pdf",
				"Content-Length": pdf.length.toString(),
			},
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

export async function GET(req: NextRequest, params: any) {
	return hasAccess(
		PERMISSIONS.READ_INVOICE.name,
		req,
		params,
		generateInvoicePDF,
	)
}
