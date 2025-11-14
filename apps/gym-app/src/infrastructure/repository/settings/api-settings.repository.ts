import { ResponseStatus } from "@/constants/response-status"
import { MediaShare } from "@/domain/entities/media-share"
import {
	SettingsProfile,
	SettingsNotifications,
	SettingsPreferences,
	Settings,
} from "@/domain/entities/settings"
import { SettingsRepository } from "@/domain/repositories/settings.repository"
import { ApiResponse } from "@/helpers/api-response"
import { axiosInstance } from "@/lib/axios"

const url = "/v1/settings"

export class ApiSettingsRepository implements SettingsRepository {
	async getAll(): Promise<Settings> {
		try {
			const response = await axiosInstance.get(url)

			const apiResponse: ApiResponse<Settings> = response.data

			if (apiResponse.status !== ResponseStatus.OK) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return {} as Settings
			}

			return apiResponse.data
		} catch (error) {
			console.error(error)
			return {} as Settings
		}
	}

	async updateProfile(settingsProfile: SettingsProfile): Promise<Settings> {
		try {
			const response = await axiosInstance.put(
				`${url}/profile`,
				settingsProfile,
			)
			const apiResponse: ApiResponse<Settings> = response.data

			if (apiResponse.status !== ResponseStatus.OK) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return {} as Settings
			}

			return apiResponse.data
		} catch (error) {
			console.error(error)
			return {} as Settings
		}
	}

	async updateNotifications(
		settingsNotifications: SettingsNotifications,
	): Promise<Settings> {
		try {
			const response = await axiosInstance.put(
				`${url}/notifications`,
				settingsNotifications,
			)
			const apiResponse: ApiResponse<Settings> = response.data

			if (apiResponse.status !== ResponseStatus.OK) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return {} as Settings
			}

			return apiResponse.data
		} catch (error) {
			console.error(error)
			return {} as Settings
		}
	}

	async updatePreferences(
		settingsPreferences: SettingsPreferences,
	): Promise<Settings> {
		try {
			const response = await axiosInstance.put(
				`${url}/preferences`,
				settingsPreferences,
			)
			const apiResponse: ApiResponse<Settings> = response.data

			if (apiResponse.status !== ResponseStatus.OK) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return {} as Settings
			}

			return apiResponse.data
		} catch (error) {
			console.error(error)
			return {} as Settings
		}
	}

	async deleteAccount(): Promise<boolean> {
		try {
			const response = await axiosInstance.delete(`${url}`)
			const apiResponse: ApiResponse<null> = response.data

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

	async getSharingOptions(): Promise<MediaShare[]> {
		try {
			console.log("get sharing options")
			const response = await axiosInstance.get(`${url}/sharing-media`)
			const apiResponse: ApiResponse<MediaShare[]> = response.data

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

	async updateSharingOptions(
		sharingOptions: MediaShare[],
	): Promise<MediaShare[]> {
		try {
			const response = await axiosInstance.put(
				`${url}/sharing-media`,
				sharingOptions,
			)
			const apiResponse: ApiResponse<MediaShare[]> = response.data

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
