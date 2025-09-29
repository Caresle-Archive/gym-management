import { z } from "zod"

export const membershipValidator = z.object({
	name: z.string().min(3).max(50),
})

export const membershipUpdateValidator = membershipValidator.extend({
	id: z.string().min(1).max(50),
})
