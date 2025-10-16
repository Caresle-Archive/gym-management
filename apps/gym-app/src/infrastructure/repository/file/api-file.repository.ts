import { ClientFile } from "@/domain/entities/client"
import { FileRepository } from "@/domain/repositories/files.repository"
import { ApiResponse } from "@/helpers/api-response"
import { axiosInstance, axiosInstanceFormData } from "@/lib/axios"

const url = "/v1/"

export class ApiFileRepository implements FileRepository {
	async uploadClientFile(
		clientId: string,
		file: File,
	): Promise<ClientFile | null> {
		try {
			const formData = new FormData()

			formData.append("file", file)
			formData.append("clientId", clientId)

			const res = await axiosInstanceFormData.post(
				`${url}/clients/files`,
				formData,
			)

			const response: ApiResponse<ClientFile> = res.data
			return response.data
		} catch (error) {
			console.error("Error uploading client file via API:", error)
			return null
		}
	}

	async getFilesByClientId(clientId: string): Promise<ClientFile[]> {
		try {
			const res = await axiosInstanceFormData.get(
				`${url}/clients/${clientId}/files`,
			)

			const response: ApiResponse<ClientFile[]> = res.data
			return response.data || []
		} catch (error) {
			console.error("Error getting client files via API:", error)
			return []
		}
	}

	async deleteClientFile(fileId: string): Promise<boolean> {
		try {
			const res = await axiosInstance.delete(`${url}/clients/files/${fileId}`)
			const response: ApiResponse<boolean> = res.data

			return response.data || false
		} catch (error) {
			console.error("Error deleting client file via API:", error)
			return false
		}
	}
}
