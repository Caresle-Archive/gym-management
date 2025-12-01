import { ResponseStatus } from "@/constants/response-status"
import { Permission } from "@/domain/entities/roles"
import { PermissionRepository } from "@/domain/repositories/permission.repository"
import { ApiResponse } from "@/helpers/api-response"
import { axiosInstance } from "@/lib/axios"

const url = "/v1/permissions"

export class ApiPermissionRepository implements PermissionRepository {
	async getAll(): Promise<Permission[]> {
		try {
			const res = await axiosInstance.get(url)
			const apiResponse: ApiResponse<Permission[]> = res.data

			// if (apiResponse.status !== ResponseStatus.OK) {}

			return apiResponse.data
		} catch (error) {
			console.error(error)
			return []
		}
	}
}
