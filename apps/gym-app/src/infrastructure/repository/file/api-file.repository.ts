import { ClientFile } from "@/domain/entities/client"
import { FileRepository } from "@/domain/repositories/files.repository"
import { ApiResponse } from "@/helpers/api-response"
import { axiosInstanceFormData } from "@/lib/axios"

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

			const response: ApiResponse<ClientFile | null> =
				await axiosInstanceFormData.post(`${url}/clients/files`, formData)

			return response.data
		} catch (error) {
			console.error("Error uploading client file via API:", error)
			return null
		}
	}
}
