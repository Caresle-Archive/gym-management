import { ResponseStatus } from "@/constants/response-status"
import { LoginCredentials, TokenPayload, User } from "@/domain/entities/auth"
import { AuthRepository } from "@/domain/repositories/auth.repository"
import { ApiResponse } from "@/helpers/api-response"
import { axiosInstance } from "@/lib/axios"

const url = "/v1/auth"

export class ApiAuthRepository implements AuthRepository {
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

			return response.data.token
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

	validateToken(token: string): Promise<TokenPayload> {
		throw new Error("Method not implemented.")
	}
}
