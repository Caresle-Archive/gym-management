import { ApiSettingsRepository } from "@/infrastructure/repository/settings/api-settings.repository"
import { SettingsService } from "../services/settings.service"

export const settingsConsumer = new SettingsService(new ApiSettingsRepository())
