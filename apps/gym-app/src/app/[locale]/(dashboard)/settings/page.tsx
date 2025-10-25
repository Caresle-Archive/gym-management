import { authService } from "@/application/serve/auth.server"
import { PERMISSIONS } from "@/constants/permissions"
import { generalUiValidation } from "@/helpers/general-ui-validation"
import SettingsPage from "./settings-page"

export default async function SettingsServerPage() {
	const token = await authService.getTokenData()

	generalUiValidation(token, PERMISSIONS.READ_SETTINGS.name)

	return <SettingsPage />
}
