import { invoiceService } from "@/application/serve/invoice.server"
import { PERMISSIONS } from "@/constants/permissions"
import { ResponseStatus } from "@/constants/response-status"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { hasAccess } from "@/helpers/has-access"
import { NextRequest } from "next/server"

const getSummary = async (req: NextRequest) => {
	try {
		const summary = await invoiceService.getMonthlyInvoiceSummary(0, 0)
		return apiResponse({
			data: summary,
			message: "Invoice summary retrieved successfully",
			status: ResponseStatus.OK,
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

export async function GET(req: NextRequest, params: any) {
	return hasAccess(PERMISSIONS.READ_INVOICE.name, req, params, getSummary)
}
