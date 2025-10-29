import { ResponseStatus } from "@/constants/response-status"
import { Subscription } from "@/domain/entities/subscription"
import { SubscriptionRepository } from "@/domain/repositories/subscription.repository"
import { ApiResponse } from "@/helpers/api-response"
import { SubscriptionMapper } from "@/infrastructure/mappers/subscription.mapper"
import { axiosInstance } from "@/lib/axios"
import { AxiosError } from "axios"

const url = "/v1/subscription"

export class ApiSubscriptionRepository implements SubscriptionRepository {
	async getAllByClientId(clientId: string): Promise<Subscription[]> {
		try {
			const response = await axiosInstance.get(url, {
				params: { clientId },
			})

			const apiResponse: ApiResponse<Subscription[]> = response.data

			if (apiResponse.status !== ResponseStatus.OK) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return []
			}

			const subscriptions = apiResponse.data.map(sub =>
				SubscriptionMapper.fromJson(sub),
			)

			return subscriptions
		} catch (error) {
			console.error(error)
			return []
		}
	}

	async getAll(): Promise<Subscription[]> {
		try {
			const response = await axiosInstance.get(url)

			const apiResponse: ApiResponse<Subscription[]> = response.data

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

	async getById(id: string): Promise<Subscription | null> {
		try {
			const response = await axiosInstance.get(`${url}/${id}`)
			const apiResponse: ApiResponse<Subscription | null> = response.data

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

	async create(subscription: Subscription): Promise<Subscription> {
		try {
			const response = await axiosInstance.post(url, subscription)
			const apiResponse: ApiResponse<Subscription> = response.data

			if (
				apiResponse.status !== ResponseStatus.OK &&
				apiResponse.status !== ResponseStatus.CREATED
			) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return subscription
			}

			return apiResponse.data
		} catch (error) {
			console.error(error)
			return subscription
		}
	}

	async update(subscription: Subscription): Promise<Subscription | null> {
		try {
			const respnse = await axiosInstance.put(
				`${url}/${subscription.id}`,
				subscription,
			)
			const apiResponse: ApiResponse<Subscription | null> = respnse.data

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
