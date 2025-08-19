import { z } from "zod"

export const clientValidator = z.object({
	name: z.string().min(3).max(50),
	email: z.nullable(z.email().optional()),
	phone: z.nullable(z.string().min(10).optional()),
	joinDate: z.date().default(new Date()),
	status: z.string().default("active"),
	membership: z.string().default("premium"),
})

export const clientUpdateValidator = clientValidator.extend({
	id: z.string().min(3).max(50),
})
