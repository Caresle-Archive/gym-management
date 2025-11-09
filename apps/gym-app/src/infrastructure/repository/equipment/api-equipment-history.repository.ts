import { ResponseStatus } from "@/constants/response-status"
import { EquipmentFile, EquipmentHistory } from "@/domain/entities/equipment"
import { EquipmentHistoryRepository } from "@/domain/repositories/equipment.repository"
import { ApiResponse } from "@/helpers/api-response"
import { axiosInstance, axiosInstanceFormData } from "@/lib/axios"

const url = "/v1/equipment/"

export class ApiEquipmentHistoryRepository
	implements EquipmentHistoryRepository
{
	async getHistoryByEquipmentName(name: string): Promise<EquipmentHistory[]> {
		try {
			const response = await axiosInstance.get(`${url}/${name}/history`)

			const apiResponse: ApiResponse<EquipmentHistory[]> = response.data

			if (apiResponse.status !== ResponseStatus.OK) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return []
			}

			return apiResponse.data
		} catch (error) {
			console.error(error)
			return []
		}
	}

	async createHistory(history: EquipmentHistory): Promise<EquipmentHistory> {
		try {
			const response = await axiosInstance.post(
				`${url}/${history.equipmentId}/history`,
				history,
			)
			const apiResponse: ApiResponse<EquipmentHistory> = response.data

			if (
				apiResponse.status !== ResponseStatus.OK &&
				apiResponse.status !== ResponseStatus.CREATED
			) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return history
			}

			return apiResponse.data
		} catch (error) {
			console.error(error)
			return history
		}
	}

	async deleteHistory(id: string): Promise<void> {
		try {
			const response = await axiosInstance.delete(`${url}/0/history/${id}`)
			const apiResponse: ApiResponse<void> = response.data

			if (apiResponse.status !== ResponseStatus.OK) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return
			}
		} catch (error) {
			console.error(error)
		}
	}

	async uploadImage(fileData: EquipmentFile): Promise<boolean> {
		try {
			if (!fileData.file) return false

			const formData = new FormData()
			formData.append("fileName", fileData.fileName)
			formData.append("fileUrl", fileData.fileUrl)
			formData.append("fileType", fileData.fileType)
			formData.append("appModule", fileData.appModule)
			formData.append("equipmentId", fileData.equipmentId)
			formData.append("file", fileData.file)

			const response = await axiosInstanceFormData.post(
				`${url}/${fileData.equipmentId}/history/0/files`,
				formData,
			)

			return (
				response.status === ResponseStatus.CREATED ||
				response.status === ResponseStatus.OK
			)
		} catch (error) {
			console.error(error)
			return false
		}
	}
}
