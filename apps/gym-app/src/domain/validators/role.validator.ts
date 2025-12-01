import z from "zod"

export const permissionValidator = z.object({
	id: z.coerce.string(),
	name: z.string().min(3).max(100),
	actionType: z.preprocess(val => {
		if (typeof val === "string") {
			return val.toUpperCase()
		}
		return val
	}, z.enum(["GET", "POST", "PUT", "DELETE"])),
})

export const roleValidator = z.object({
	name: z.string().min(3).max(50),
	active: z.boolean().default(true),
	permissions: z.array(permissionValidator).optional().default([]),
})
