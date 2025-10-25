import { authService } from "@/application/serve/auth.server"
import { PERMISSIONS } from "@/constants/permissions"
import { generalUiValidation } from "@/helpers/general-ui-validation"
import SubscriptionsPage from "./subscription-page"

export default async function SubscriptionsServerPage() {
	const token = await authService.getTokenData()

	generalUiValidation(token, PERMISSIONS.READ_SUBSCRIPTIONS.name)

	return <SubscriptionsPage />
}
