import { authService } from "@/application/serve/auth.server"
import { PERMISSIONS } from "@/constants/permissions"
import { generalUiValidation } from "@/helpers/general-ui-validation"
import InvoicePage from "./invoice-page"

export default async function InvoiceServerPage() {
	const token = await authService.getTokenData()

	generalUiValidation(token, PERMISSIONS.READ_INVOICE.name)

	return <InvoicePage />
}
