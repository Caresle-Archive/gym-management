import z from "zod"

export const settingsProfileSchema = z.object({
	name: z.string().min(1).max(255),
	email: z.nullable(z.email()),
	phone: z.string().default(""),
	// phone: z.nullable(z.string().min(1).max(255).default("")).default(null),
})

export const settingsNotificationsSchema = z.object({
	emailUpdates: z.boolean().default(true),
	pushNotifications: z.boolean().default(true),
	weeklyReport: z.boolean().default(true),
	paymentAlerts: z.boolean().default(true),
})

export const settingsPreferencesSchema = z.object({
	timezone: z.string().min(1).max(255),
	currency: z.string().min(1).max(255),
	language: z.enum(["en", "es"]),
})
