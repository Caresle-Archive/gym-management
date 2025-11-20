import z from "zod"
export const templateMetadataValidator = z.object({
	primaryColor: z.string().default("#000000"),
	secondaryColor: z.string().default("#ffffff"),
	fontFamily: z.string().default("Arial"),
	fontSize: z.string().default("16px"),
	logoUrl: z.string().optional(),
	companyName: z.string().optional(),
	companyAddress: z.string().optional(),
	companyEmail: z.string().optional(),
	companyPhone: z.string().optional(),
})

export const templateValidator = z.object({
	name: z.string().min(1).max(100),
	content: z.string().default(""),
	metadata: templateMetadataValidator.nullable().default(null),
})
