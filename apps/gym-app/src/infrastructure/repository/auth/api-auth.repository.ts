import { ResponseStatus } from "@/constants/response-status"
import {
	LoginCredentials,
	TokenPayload,
	User,
	UserSession,
} from "@/domain/entities/auth"
import { AuthRepository } from "@/domain/repositories/auth.repository"
import { ApiResponse } from "@/helpers/api-response"
import { axiosInstance } from "@/lib/axios"

const url = "/v1/auth"

export class ApiAuthRepository implements AuthRepository {
	async getAllUsers(): Promise<User[]> {
		try {
			const res = await axiosInstance.get(`${url}/user`)
			const apiResponse: ApiResponse<User[]> = res.data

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

	async createUser(
		user: Omit<User, "id"> & { password: string },
	): Promise<void> {
		try {
			const response = await axiosInstance.post(`${url}/user`, user)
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

	async login(credentials: LoginCredentials): Promise<string> {
		try {
			const response = await axiosInstance.post(`${url}/login`, credentials)
			const apiResponse: ApiResponse<{ token: string }> = response.data

			if (apiResponse.status !== ResponseStatus.OK) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return ""
			}

			return response.data.data.token
		} catch (error) {
			console.error(error)
			return ""
		}
	}

	async logout(token: string): Promise<void> {
		try {
			const response = await axiosInstance.post(`${url}/logout`, { token })
			const apiResponse: ApiResponse<void> = response.data

			if (apiResponse.status !== ResponseStatus.OK) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
			}
		} catch (error) {
			console.error(error)
		}
	}

	getTokenData(): Promise<TokenPayload | null> {
		throw new Error("Method not implemented.")
	}

	async getUserSessions(userId: string): Promise<UserSession[]> {
		try {
			const response = await axiosInstance.get(`${url}/sessions`)
			const apiResponse: ApiResponse<UserSession[]> = response.data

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

	async removeSession(sessionId: string): Promise<void> {
		try {
			await axiosInstance.delete(`${url}/sessions/${sessionId}`)
		} catch (error) {
			console.error(error)
		}
	}

	async deleteAccount(username: string, password: string): Promise<boolean> {
		try {
			const response = await axiosInstance.delete(`${url}/user`, {
				data: { username, password },
			})
			const apiResponse: ApiResponse<void> = response.data

			if (apiResponse.status !== ResponseStatus.OK) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return false
			}

			return true
		} catch (error) {
			console.error(error)
			return false
		}
	}

	async changePassword(newPassword: string): Promise<boolean> {
		try {
			const response = await axiosInstance.put(`${url}/user/password`, {
				newPassword,
			})
			const apiResponse: ApiResponse<void> = response.data

			if (apiResponse.status !== ResponseStatus.OK) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return false
			}

			return true
		} catch (error) {
			console.error(error)
			return false
		}
	}

	async updateUser(user: User & { password?: string }): Promise<void> {
		try {
			await axiosInstance.put(`${url}/user/`, user)
		} catch (error) {
			console.error(error)
		}
	}

	async deleteAccountByAdmin(userId: string): Promise<boolean> {
		try {
			const response = await axiosInstance.delete(`${url}/user/admin/${userId}`)
			const apiResponse: ApiResponse<void> = response.data

			if (apiResponse.status !== ResponseStatus.OK) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return false
			}

			return true
		} catch (error) {
			console.error(error)
			return false
		}
	}
}
