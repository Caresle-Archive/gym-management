import { ResponseStatus } from "@/constants/response-status"
import { Membership } from "@/domain/entities/membership"
import { MemebershipRepository } from "@/domain/repositories/membership.repository"
import { ApiResponse } from "@/helpers/api-response"
import { axiosInstance } from "@/lib/axios"
import { AxiosError } from "axios"

const url = "/v1/membership"

export class ApiMembershipRepository implements MemebershipRepository {
	async getAll(): Promise<Membership[]> {
		try {
			const response = await axiosInstance.get(url)

			const apiResponse: ApiResponse<Membership[]> = response.data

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

	async getById(id: string): Promise<Membership | null> {
		try {
			const response = await axiosInstance.get(`${url}/${id}`)
			const apiResponse: ApiResponse<Membership | null> = response.data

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

	async create(membership: Membership): Promise<Membership> {
		try {
			const response = await axiosInstance.post(url, membership)
			const apiResponse: ApiResponse<Membership> = response.data

			if (
				apiResponse.status !== ResponseStatus.OK &&
				apiResponse.status !== ResponseStatus.CREATED
			) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return membership
			}

			return apiResponse.data
		} catch (error) {
			console.error(error)
			return membership
		}
	}

	async update(membership: Membership): Promise<Membership | null> {
		try {
			const respnse = await axiosInstance.put(
				`${url}/${membership.id}`,
				membership,
			)
			const apiResponse: ApiResponse<Membership | null> = respnse.data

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
