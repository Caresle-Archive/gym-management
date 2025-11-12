import { SettingsService } from "../services/settings.service"
import { PostgreSettingsRepository } from "@/infrastructure/repository/settings/postgre-settings.repository"
import { PostgreAuthRepository } from "@/infrastructure/repository/auth/postgre-auth.repository"

export const settingsService = new SettingsService(
	new PostgreSettingsRepository(new PostgreAuthRepository()),
)
