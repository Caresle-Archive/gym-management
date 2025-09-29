import { invoiceFacade } from "@/application/facades/invoice-share.facade"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { NextRequest } from "next/server"

export async function GET(req: NextRequest) {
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
