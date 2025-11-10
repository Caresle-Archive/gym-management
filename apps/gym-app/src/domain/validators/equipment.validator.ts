import { z } from "zod"

export const equipmentCategoryValidator = z.object({
	id: z.coerce.string().default(`new-${Date.now()}`),
	name: z.string().min(1),
})

export const equipmentValidator = z.object({
	name: z.string().min(1, "Name is required").max(255),
	category: equipmentCategoryValidator.optional(),
	location: z.nullable(z.string().optional()).default(null),
	status: z.nullable(z.string().default("operational")),
	lastMaintenance: z.nullable(z.date()).default(null),
	nextMaintenance: z.nullable(z.date()).default(null),
	warrantyActive: z.boolean().default(true),
})

export const equipmentUpdateValidator = equipmentValidator.extend({
	id: z.string(),
})

export const equipmentHistoryValidator = z.object({
	equipmentId: z.string().min(1),
	equipmentName: z.string().min(1),
	status: z.string().min(1),
	actionType: z.string().min(1),
	changeDescription: z.string().min(1),
	changeAt: z.nullable(z.date().optional()).default(null),
	meta: z.any().optional().nullable().default(null),
})

export const equipmentFilesValidator = z.object({
	equipmentId: z.string().min(1),
	fileName: z.string().min(1),
	fileUrl: z.string().min(1),
	fileType: z.string().min(1),
	appModule: z.string().min(1),
	uploadedAt: z.nullable(z.date().optional()).default(null),
})
