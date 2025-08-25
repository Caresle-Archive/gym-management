import z from "zod"

export const subscriptionValidator = z.object({
	clientId: z.coerce.string().min(1),
	planId: z.coerce.string().min(1),
	price: z.coerce.number().min(0),
	status: z.string().default("active"),
	startDate: z.coerce.date().default(new Date()),
	endDate: z.coerce.date().default(new Date()),
	autoRenew: z.boolean().default(true),
})

export const subscriptionUpdateValidator = subscriptionValidator.extend({
	id: z.string(),
})
