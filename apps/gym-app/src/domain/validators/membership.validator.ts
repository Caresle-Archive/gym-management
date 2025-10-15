import { z } from "zod"

export const membershipValidator = z.object({
	name: z.string("Please add a name").min(3).max(50),
	price: z.coerce.number().min(0).default(0),
	currency: z.string("Please add a currency").min(1).max(10).default("USD"),
	description: z
		.nullable(z.array(z.object({ text: z.string().min(1).max(255) })))
		.default(null),
})

export const membershipUpdateValidator = membershipValidator.extend({
	id: z.string().min(1).max(50),
})
