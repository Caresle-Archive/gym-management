import { z } from "zod"

export const equipmentValidator = z.object({
	name: z.string(),
	category: z.string().optional(),
	location: z.string().optional(),
	status: z.nullable(z.string().default("operational")),
	lastMaintenance: z.nullable(z.date()),
	nextMaintenance: z.nullable(z.date()),
	warrantyActive: z.boolean().default(true),
})

export const equipmentUpdateValidator = equipmentValidator.extend({
	id: z.string(),
})
