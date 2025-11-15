import { MediaShare } from "@/domain/entities/media-share"
import {
	Settings,
	SettingsNotifications,
	SettingsPreferences,
	SettingsProfile,
} from "@/domain/entities/settings"
import { SettingsRepository } from "@/domain/repositories/settings.repository"

export class SettingsService {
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

	getSharingOptions(): Promise<MediaShare[]> {
		return this.settingsRepository.getSharingOptions()
	}

	updateSharingOptions(sharingOptions: MediaShare[]): Promise<MediaShare[]> {
		return this.settingsRepository.updateSharingOptions(sharingOptions)
	}
}
