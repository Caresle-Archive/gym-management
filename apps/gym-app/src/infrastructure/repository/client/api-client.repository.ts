import { ResponseStatus } from "@/constants/response-status"
import { Client } from "@/domain/entities/client"
import { ClientRepository } from "@/domain/repositories/client.repository"
import { ApiResponse } from "@/helpers/api-response"
import { axiosInstance } from "@/lib/axios"
import { AxiosError } from "axios"

const url = "/v1/clients"

export class ApiClientRepository implements ClientRepository {
	async getAll(): Promise<Client[]> {
		try {
			const response = await axiosInstance.get(url)

			const apiResponse: ApiResponse<Client[]> = response.data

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

	async getById(id: string): Promise<Client | null> {
		try {
			const response = await axiosInstance.get(`${url}/${id}`)
			const apiResponse: ApiResponse<Client | null> = response.data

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

	async create(client: Client): Promise<Client> {
		try {
			const response = await axiosInstance.post(url, client)
			const apiResponse: ApiResponse<Client> = response.data

			if (
				apiResponse.status !== ResponseStatus.OK &&
				apiResponse.status !== ResponseStatus.CREATED
			) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return client
			}

			return apiResponse.data
		} catch (error) {
			console.error(error)
			return client
		}
	}

	async update(client: Client): Promise<Client | null> {
		try {
			const respnse = await axiosInstance.put(`${url}/${client.id}`, client)
			const apiResponse: ApiResponse<Client | null> = respnse.data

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
