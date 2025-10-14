import { z } from "zod"

export const membershipValidator = z.object({
	name: z.string().min(3).max(50),
	price: z.coerce.number().min(0).default(0),
	currency: z.string().min(1).max(10).default("USD"),
})

export const membershipUpdateValidator = membershipValidator.extend({
	id: z.string().min(1).max(50),
})
