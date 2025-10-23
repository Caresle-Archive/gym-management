import { ResponseStatus } from "@/constants/response-status"
import { Equipment, EquipmentStatus } from "@/domain/entities/equipment"
import { EquipmentRepository } from "@/domain/repositories/equipment.repository"
import { ApiResponse } from "@/helpers/api-response"
import { axiosInstance } from "@/lib/axios"
import { AxiosError } from "axios"

const url = "/v1/equipment"

export class ApiEquipmentRepository implements EquipmentRepository {
	async getAll(): Promise<Equipment[]> {
		try {
			const response = await axiosInstance.get(url)

			const apiResponse: ApiResponse<Equipment[]> = response.data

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

	async getStatusCounts(): Promise<EquipmentStatus[]> {
		try {
			const response = await axiosInstance.get(`${url}/status`)

			const apiResponse: ApiResponse<EquipmentStatus[]> = response.data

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

	async getById(id: string): Promise<Equipment | null> {
		try {
			const response = await axiosInstance.get(`${url}/${id}`)
			const apiResponse: ApiResponse<Equipment | null> = response.data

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

	async create(equipment: Equipment): Promise<Equipment> {
		try {
			const response = await axiosInstance.post(url, equipment)
			const apiResponse: ApiResponse<Equipment> = response.data

			if (
				apiResponse.status !== ResponseStatus.OK &&
				apiResponse.status !== ResponseStatus.CREATED
			) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return equipment
			}

			return apiResponse.data
		} catch (error) {
			console.error(error)
			return equipment
		}
	}

	async update(equipment: Equipment): Promise<Equipment | null> {
		try {
			const respnse = await axiosInstance.put(
				`${url}/${equipment.id}`,
				equipment,
			)
			const apiResponse: ApiResponse<Equipment | null> = respnse.data

			if (apiResponse.status !== ResponseStatus.OK) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return null
			}

			return apiResponse.data
		} catch (error) {
			console.error(error)

			if (error instanceof AxiosError) {
				const response = error.response?.data as ApiResponse<null>
				console.log(response)
			}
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
