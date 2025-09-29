export interface Settings
	extends SettingsProfile,
		SettingsNotifications,
		SettingsPreferences {}

export interface SettingsProfile {
	name: string
	email: string | null
	phone: string | null
}

export interface SettingsNotifications {
	emailUpdates: boolean
	pushNotifications: boolean
	weeklyReport: boolean
	paymentAlerts: boolean
}

export interface SettingsPreferences {
	timezone: string
	currency: string
	language: LanguageOptions
}

export type LanguageOptions = "en" | "es"
