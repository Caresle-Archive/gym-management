import { ResponseStatus } from "@/constants/response-status"
import { SubscriptionHistory } from "@/domain/entities/subscription"
import { SubscriptionHistoryRepository } from "@/domain/repositories/subscription.repository"
import { ApiResponse } from "@/helpers/api-response"
import { axiosInstance } from "@/lib/axios"

const url = "/v1/subscription/history"

export class ApiSubscriptionHistoryRepository
	implements SubscriptionHistoryRepository
{
	async getHistoryByClientId(clientId: string): Promise<SubscriptionHistory[]> {
		try {
			const response = await axiosInstance.get(url, {
				params: { clientId },
			})

			const apiResponse: ApiResponse<SubscriptionHistory[]> = response.data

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
}
