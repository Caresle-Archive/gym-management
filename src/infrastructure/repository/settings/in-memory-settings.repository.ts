import {
	SettingsProfile,
	SettingsNotifications,
	SettingsPreferences,
	Settings,
} from "@/domain/entities/settings"
import { SettingsRepository } from "@/domain/repositories/settings.repository"

export class InMemorySettingsRepository implements SettingsRepository {
	getAll(): Promise<Settings> {
		throw new Error("Method not implemented.")
	}
	updateProfile(settingsProfile: SettingsProfile): Promise<Settings> {
		throw new Error("Method not implemented.")
	}
	updateNotifications(
		settingsNotifications: SettingsNotifications,
	): Promise<Settings> {
		throw new Error("Method not implemented.")
	}
	updatePreferences(
		settingsPreferences: SettingsPreferences,
	): Promise<Settings> {
		throw new Error("Method not implemented.")
	}
	deleteAccount(): Promise<boolean> {
		throw new Error("Method not implemented.")
	}
}
