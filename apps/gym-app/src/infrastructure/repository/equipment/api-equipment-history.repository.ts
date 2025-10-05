import { ResponseStatus } from "@/constants/response-status"
import { EquipmentHistory } from "@/domain/entities/equipment"
import { EquipmentHistoryRepository } from "@/domain/repositories/equipment.repository"
import { ApiResponse } from "@/helpers/api-response"
import { axiosInstance } from "@/lib/axios"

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
}
