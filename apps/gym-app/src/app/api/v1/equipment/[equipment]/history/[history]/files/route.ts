import { equipmentHistoryService } from "@/application/serve/equipment-history.server"
import { storageService } from "@/application/serve/storage.server"
import { PERMISSIONS } from "@/constants/permissions"
import { ResponseStatus } from "@/constants/response-status"
import { equipmentFilesValidator } from "@/domain/validators/equipment.validator"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { formDataToJson } from "@/helpers/fromDataToJson"
import { hasAccess } from "@/helpers/has-access"
import { NextRequest } from "next/server"
import z from "zod"

interface EquipmentHistoryParams {
	params: Promise<{ equipment: string; history: string }>
}

const createEquipmentFile = async (
	req: NextRequest,
	{ params }: EquipmentHistoryParams,
) => {
	try {
		const formData = await req.formData()
		const file = formData.get("file")

		if (!(file instanceof File)) {
			return apiResponse({
				status: ResponseStatus.BAD_REQUEST,
				data: null,
				message: "File is required",
			})
		}
		// const { history: historyId } = await params

		const json = formDataToJson(formData, { excludeFiles: true })

		const validated = equipmentFilesValidator.safeParse(json)

		if (!validated.success) {
			const errors = z.flattenError(validated.error).fieldErrors

			return apiResponse({
				status: ResponseStatus.BAD_REQUEST,
				data: null,
				message: "Validation errors",
				errors,
			})
		}

		// Save the file on the storage
		const fileData = await storageService.uploadFile(
			file,
			`equipment_history/${validated.data.equipmentId}/`,
		)

		if (!fileData) {
			return apiResponse({
				status: ResponseStatus.INTERNAL_SERVER_ERROR,
				data: null,
				message: "Failed to upload file",
			})
		}

		// Save the file record in the database
		const uploaded = await equipmentHistoryService.uploadImage({
			id: "0",
			...validated.data,
			uploadedAt: validated.data.uploadedAt || new Date(),
			fileUrl: fileData?.filePath || "",
		})

		return apiResponse({
			status: uploaded ? ResponseStatus.CREATED : ResponseStatus.BAD_REQUEST,
			data: null,
			message: "File uploaded successfully",
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}

export async function POST(req: NextRequest, params: EquipmentHistoryParams) {
	return hasAccess(
		PERMISSIONS.CREATE_EQUIPMENT_MAINTENANCE.name,
		req,
		params,
		createEquipmentFile,
	)
}
