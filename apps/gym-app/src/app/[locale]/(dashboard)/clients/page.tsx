import { authService } from "@/application/serve/auth.server"
import ClientsPage from "./clients-page"
import { PERMISSIONS } from "@/constants/permissions"
import { generalUiValidation } from "@/helpers/general-ui-validation"

export default async function ClientServePage() {
	const tokenPayload = await authService.getTokenData()
	generalUiValidation(tokenPayload, PERMISSIONS.READ_CLIENT.name)

	return <ClientsPage />
}
