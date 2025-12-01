import z from "zod"

export const userValidator = z.object({
	username: z.string().min(3).max(30),
	email: z.optional(z.email().max(255).default("")).default(""),
	password: z.string().min(3).max(100),
	role: z.string().min(1).max(255),
})
