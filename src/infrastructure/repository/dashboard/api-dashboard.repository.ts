import { ResponseStatus } from "@/constants/response-status"
import { RecentActivity } from "@/domain/entities/recent-activity"
import { DashboardRepository } from "@/domain/repositories/dashboard.repository"
import { ApiResponse } from "@/helpers/api-response"
import { axiosInstance } from "@/lib/axios"

const url = "/v1/dashboard"

export class ApiDashboardRepository implements DashboardRepository {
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
}
