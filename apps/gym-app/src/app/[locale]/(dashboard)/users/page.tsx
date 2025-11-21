import { generalUiValidation } from "@/helpers/general-ui-validation"
import UsersPage from "./users-page"
import { authService } from "@/application/serve/auth.server"
import { PERMISSIONS } from "@/constants/permissions"

export default async function Page() {
	const tokenPayload = await authService.getTokenData()
	// TODO: Add permissions for users page
	// generalUiValidation(tokenPayload, PERMISSIONS.READ_CLIENT.name)

	return <UsersPage />
}
