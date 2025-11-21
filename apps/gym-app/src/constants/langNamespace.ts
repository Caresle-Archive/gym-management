export const langNamespace = Object.freeze({
	clients: "Clients",
	subscriptions: "Subscriptions",
	invoices: "Invoices",
	equipment: "Equipment",
	settings: "Settings",
	settingsTemplate: "Settings.invoicing.templateModal",
	settingsSharingOptions: "Settings.invoicing.sharingOptionsModal",
	navigation: "Navigation",
	dashboard: "Dashboard",
	login: "Login",
	users: "Users",
})

export interface LanguageSupportItem {
	key: string
	label: string
}

export const LANGUAGE_SUPPORT = {
	en: {
		key: "en",
		label: "English",
	},
	es: {
		key: "es",
		label: "Español",
	},
} as const

export const DEFAULT_LANGUAGE = "en"
