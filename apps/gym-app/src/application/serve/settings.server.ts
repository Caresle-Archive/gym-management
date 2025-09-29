import { InMemorySettingsRepository } from "@/infrastructure/repository/settings/in-memory-settings.repository"
import { SettingsService } from "../services/settings.service"

export const settingsService = new SettingsService(
	new InMemorySettingsRepository(),
)
