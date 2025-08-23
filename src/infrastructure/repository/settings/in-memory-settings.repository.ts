import {
	SettingsProfile,
	SettingsNotifications,
	SettingsPreferences,
	Settings,
} from "@/domain/entities/settings"
import { SettingsRepository } from "@/domain/repositories/settings.repository"

let settings: Settings = {
	currency: "USD",
	language: "en",
	timezone: "America/New_York",
	email: "test@test.com",
	emailUpdates: true,
	pushNotifications: true,
	weeklyReport: false,
	paymentAlerts: false,
	name: "Test User",
	phone: "",
}

export class InMemorySettingsRepository implements SettingsRepository {
	getAll(): Promise<Settings> {
		return new Promise(resolve => {
			setTimeout(() => {
				resolve(settings)
			}, 1000)
		})
	}

	updateProfile(settingsProfile: SettingsProfile): Promise<Settings> {
		return new Promise(resolve => {
			setTimeout(() => {
				settings = {
					...settings,
					...settingsProfile,
				}
				resolve(settings)
			}, 1000)
		})
	}

	updateNotifications(
		settingsNotifications: SettingsNotifications,
	): Promise<Settings> {
		return new Promise(resolve => {
			setTimeout(() => {
				settings = {
					...settings,
					...settingsNotifications,
				}
				resolve(settings)
			}, 1000)
		})
	}

	updatePreferences(
		settingsPreferences: SettingsPreferences,
	): Promise<Settings> {
		return new Promise(resolve => {
			setTimeout(() => {
				settings = {
					...settings,
					...settingsPreferences,
				}
				resolve(settings)
			}, 1000)
		})
	}

	deleteAccount(): Promise<boolean> {
		return new Promise(resolve => {
			setTimeout(() => {
				resolve(true)
			}, 1000)
		})
	}
}
