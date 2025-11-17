import { Template } from "@/domain/entities/template"
import { TemplateRepository } from "@/domain/repositories/template.repository"
import { ApiResponse } from "@/helpers/api-response"
import { axiosInstance } from "@/lib/axios"

const url = "/v1/templates"

export class ApiTemplateRepository implements TemplateRepository {
	convertTemplateToString(template: Template): Promise<string> {
		throw new Error("Method not implemented.")
	}

	createTemplate(template: Omit<Template, "id">): Promise<Template> {
		throw new Error("Method not implemented.")
	}

	updateTemplate(template: Template): Promise<Template> {
		throw new Error("Method not implemented.")
	}

	getTemplateById(id: string): Promise<Template | null> {
		throw new Error("Method not implemented.")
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

	deleteTemplate(id: string): Promise<void> {
		throw new Error("Method not implemented.")
	}
}
