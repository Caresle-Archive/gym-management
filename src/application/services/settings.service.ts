import {
	Settings,
	SettingsNotifications,
	SettingsPreferences,
	SettingsProfile,
} from "@/domain/entities/settings"
import { SettingsRepository } from "@/domain/repositories/settings.repository"
import { ApiSettingsRepository } from "@/infrastructure/repository/settings/api-settings.repository"
import { InMemorySettingsRepository } from "@/infrastructure/repository/settings/in-memory-settings.repository"

class SettingsService {
	constructor(private settingsRepository: SettingsRepository) {}

	getAll(): Promise<Settings> {
		return this.settingsRepository.getAll()
	}

	updateProfile(settingsProfile: SettingsProfile): Promise<Settings> {
		return this.settingsRepository.updateProfile(settingsProfile)
	}
	updateNotifications(
		settingsNotifications: SettingsNotifications,
	): Promise<Settings> {
		return this.settingsRepository.updateNotifications(settingsNotifications)
	}

	updatePreferences(
		settingsPreferences: SettingsPreferences,
	): Promise<Settings> {
		return this.settingsRepository.updatePreferences(settingsPreferences)
	}

	deleteAccount(): Promise<boolean> {
		return this.settingsRepository.deleteAccount()
	}
}

export const settingsService = new SettingsService(
	new InMemorySettingsRepository(),
)

export const settingsConsumer = new SettingsService(new ApiSettingsRepository())
