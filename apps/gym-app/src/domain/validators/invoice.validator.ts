import { z } from "zod"

export const invoiceValidator = z.object({
	clientId: z.string().min(1),
	clientName: z.string().min(1).max(100),
	amount: z.number().positive(),
	currency: z.string().min(1).max(10).default("USD"),
	// this field is auto set in the database
	// so it should not be provided by the user
	generatedDate: z.coerce.date().default(() => new Date()),
	subscriptionStartDate: z.coerce.date(),
	subscriptionEndDate: z.coerce.date(),
	membership: z.string().min(1).max(50),
	filePath: z.nullable(z.string().optional()).default(null),
})

export const invoiceUpdateValidator = invoiceValidator.extend({
	id: z.string().min(1),
})

export const invoiceShare = z.object({
	media: z.enum(["email", "whatsapp", "telegram"]),
})
