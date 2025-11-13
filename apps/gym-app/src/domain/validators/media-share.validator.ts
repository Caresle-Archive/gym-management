import z from "zod"

export const mediaShareValidator = z.object({
	id: z.coerce.string(),
	name: z.string().min(1).max(255),
	enabled: z.boolean().default(true),
	options: z.looseObject({}),
})

export const mediaShareListValidator = z.array(mediaShareValidator)
