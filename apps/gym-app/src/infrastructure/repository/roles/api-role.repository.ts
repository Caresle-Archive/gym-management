import { ResponseStatus } from "@/constants/response-status"
import { Role } from "@/domain/entities/roles"
import { RolesRepository } from "@/domain/repositories/roles.repository"
import { ApiResponse } from "@/helpers/api-response"
import { axiosInstance } from "@/lib/axios"

const url = "/v1/roles"

export class ApiRoleRepository implements RolesRepository {
	async getAllRoles(): Promise<Role[]> {
		try {
			const response = await axiosInstance.get(url)

			const apiResponse: ApiResponse<Role[]> = response.data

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

	async getRoleById(id: string): Promise<Role | null> {
		try {
			const response = await axiosInstance.get(`${url}/${id}`)

			const apiResponse: ApiResponse<Role> = response.data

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

	async createRole(role: Role): Promise<Role> {
		try {
			const response = await axiosInstance.post(url, role)

			const apiResponse: ApiResponse<Role> = response.data

			if (apiResponse.status !== ResponseStatus.OK) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return role
			}

			return apiResponse.data
		} catch (error) {
			console.error(error)
			return role
		}
	}

	async updateRole(role: Role): Promise<Role> {
		try {
			const response = await axiosInstance.put(`${url}/${role.id}`, role)

			const apiResponse: ApiResponse<Role> = response.data

			if (apiResponse.status !== ResponseStatus.OK) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return role
			}

			return apiResponse.data
		} catch (error) {
			console.error(error)
			return role
		}
	}

	async deleteRole(roleId: string): Promise<void> {
		try {
			const response = await axiosInstance.delete(`${url}/${roleId}`)

			const apiResponse: ApiResponse<void> = response.data

			if (apiResponse.status !== ResponseStatus.OK) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return
			}

			return
		} catch (error) {
			console.error(error)
			return
		}
	}
}
