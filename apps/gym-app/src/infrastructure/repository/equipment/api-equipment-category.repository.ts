import { ResponseStatus } from "@/constants/response-status"
import { EquipmentCategory } from "@/domain/entities/equipment"
import { EquipmentCategoryRepository } from "@/domain/repositories/equipment.repository"
import { ApiResponse } from "@/helpers/api-response"
import { axiosInstance } from "@/lib/axios"

const url = "/v1/equipment/category"

export class ApiEquipmentCategoryRepository
	implements EquipmentCategoryRepository
{
	async getAll(): Promise<EquipmentCategory[]> {
		try {
			const response = await axiosInstance.get(url)

			const apiResponse: ApiResponse<EquipmentCategory[]> = response.data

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

	async getById(id: string): Promise<EquipmentCategory | null> {
		try {
			const response = await axiosInstance.get(`${url}/${id}`)
			const apiResponse: ApiResponse<EquipmentCategory | null> = response.data

			if (apiResponse.status !== ResponseStatus.OK) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return null
			}

			return apiResponse.data
		} catch (error) {
			console.error(error)
			return null
		}
	}

	async create(
		equipmentCategory: EquipmentCategory,
	): Promise<EquipmentCategory> {
		try {
			const response = await axiosInstance.post(url, equipmentCategory)
			const apiResponse: ApiResponse<EquipmentCategory> = response.data

			if (
				apiResponse.status !== ResponseStatus.CREATED &&
				apiResponse.status !== ResponseStatus.OK
			) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return equipmentCategory
			}

			return apiResponse.data
		} catch (error) {
			console.error(error)
			return equipmentCategory
		}
	}

	async update(
		equipmentCategory: EquipmentCategory,
	): Promise<EquipmentCategory | null> {
		try {
			const respnse = await axiosInstance.put(
				`${url}/${equipmentCategory.id}`,
				equipmentCategory,
			)
			const apiResponse: ApiResponse<EquipmentCategory | null> = respnse.data

			if (apiResponse.status !== ResponseStatus.OK) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return null
			}

			return apiResponse.data
		} catch (error) {
			console.error(error)
			return null
		}
	}

	async delete(id: string): Promise<void> {
		try {
			const response = await axiosInstance.delete(`${url}/${id}`)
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
