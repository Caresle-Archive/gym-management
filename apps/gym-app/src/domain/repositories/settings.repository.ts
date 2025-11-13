import { MediaShare } from "../entities/media-share"
import {
	Settings,
	SettingsNotifications,
	SettingsPreferences,
	SettingsProfile,
} from "../entities/settings"

export interface SettingsRepository {
	getAll(): Promise<Settings>
	updateProfile(settingsProfile: SettingsProfile): Promise<Settings>
	updateNotifications(
		settingsNotifications: SettingsNotifications,
	): Promise<Settings>
	updatePreferences(settingsPreferences: SettingsPreferences): Promise<Settings>
	deleteAccount(): Promise<boolean>
	getSharingOptions(): Promise<MediaShare[]>
	updateSharingOptions(sharingOptions: MediaShare[]): Promise<MediaShare[]>
}
