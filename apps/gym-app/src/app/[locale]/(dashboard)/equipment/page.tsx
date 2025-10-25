import { authService } from "@/application/serve/auth.server"
import { PERMISSIONS } from "@/constants/permissions"
import { generalUiValidation } from "@/helpers/general-ui-validation"
import EquipmentPage from "./equipment-page"

export default async function EquipmentServerPage() {
	const token = await authService.getTokenData()

	generalUiValidation(token, PERMISSIONS.READ_EQUIPMENT.name)

	return <EquipmentPage />
}
