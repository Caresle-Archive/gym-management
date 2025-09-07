import { ResponseStatus } from "@/constants/response-status"
import { RecentActivity } from "@/domain/entities/recent-activity"
import { TopCardDashboard } from "@/domain/entities/top-card-dashboard"
import { UpcomingPayments } from "@/domain/entities/upcoming-payments"
import { DashboardRepository } from "@/domain/repositories/dashboard.repository"
import { ApiResponse } from "@/helpers/api-response"
import { axiosInstance } from "@/lib/axios"

const url = "/v1/dashboard"

export class ApiDashboardRepository implements DashboardRepository {
	async getUpcomingPayments(): Promise<UpcomingPayments[]> {
		try {
			const response = await axiosInstance.get(`${url}/upcoming-payments`)

			const apiResponse: ApiResponse<UpcomingPayments[]> = response.data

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

	async getRecentActivity(): Promise<RecentActivity[]> {
		try {
			const response = await axiosInstance.get(`${url}/recent-activity`)

			const apiResponse: ApiResponse<RecentActivity[]> = response.data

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

	async getTopCardData(): Promise<TopCardDashboard> {
		try {
			const response = await axiosInstance.get(`${url}/top-card`)

			const apiResponse: ApiResponse<TopCardDashboard> = response.data

			if (apiResponse.status !== ResponseStatus.OK) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				throw new Error("Failed to fetch top card data")
			}

			return apiResponse.data
		} catch (error) {
			console.error(error)
			throw new Error("Failed to fetch top card data")
		}
	}
}
