import { Template } from "@/domain/entities/template"
import { TemplateRepository } from "@/domain/repositories/template.repository"
import { ApiResponse } from "@/helpers/api-response"
import { axiosInstance } from "@/lib/axios"

const url = "/v1/templates"

export class ApiTemplateRepository implements TemplateRepository {
	convertTemplateToString(template: Template): Promise<string> {
		throw new Error("Method not allowed in API repository.")
	}

	async createTemplate(template: Omit<Template, "id">): Promise<Template> {
		try {
			const response = await axiosInstance.post(url, template)
			const apiResponse: ApiResponse<Template> = response.data

			return apiResponse.data as Template
		} catch (error) {
			console.error("Error creating template via API:", error)
			return template as Template
		}
	}

	async updateTemplate(template: Template): Promise<Template> {
		try {
			const response = await axiosInstance.put(
				`${url}/${template.id}`,
				template,
			)
			const apiResponse: ApiResponse<Template> = response.data

			return apiResponse.data as Template
		} catch (error) {
			console.error("Error updating template via API:", error)
			return template
		}
	}

	async getTemplateById(id: string): Promise<Template | null> {
		try {
			const response = await axiosInstance.get(`${url}/${id}`)
			const apiResponse: ApiResponse<Template> = response.data

			return apiResponse.data || null
		} catch (error) {
			console.error("Error fetching template from API:", error)
			return null
		}
	}

	async getAllTemplates(): Promise<Template[]> {
		try {
			const response = await axiosInstance.get(url)
			const apiResponse: ApiResponse<Template[]> = response.data

			return apiResponse.data || []
		} catch (error) {
			console.error("Error fetching templates from API:", error)
			return []
		}
	}

	async deleteTemplate(id: string): Promise<void> {
		try {
			const response = await axiosInstance.delete(`${url}/${id}`)
			const apiResponse: ApiResponse<null> = response.data
		} catch (error) {
			console.error("Error deleting template via API:", error)
		}
	}
}
