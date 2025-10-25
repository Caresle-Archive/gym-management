import { authService } from "@/application/serve/auth.server"
import { PERMISSIONS } from "@/constants/permissions"
import { generalUiValidation } from "@/helpers/general-ui-validation"

export default async function SettingsPage() {
	const token = await authService.getTokenData()

	generalUiValidation(token, PERMISSIONS.READ_SETTINGS.name)

	return <SettingsPage />
}
