import { Template } from "@/domain/entities/template"
import { TemplateRepository } from "@/domain/repositories/template.repository"

export class TemplateService {
	constructor(private templateRepository: TemplateRepository) {}

	async getAllTemplates(): Promise<Template[]> {
		return this.templateRepository.getAllTemplates()
	}

	async getTemplateById(id: string): Promise<Template | null> {
		return this.templateRepository.getTemplateById(id)
	}

	async createTemplate(template: Omit<Template, "id">): Promise<Template> {
		return this.templateRepository.createTemplate(template)
	}

	async updateTemplate(template: Template): Promise<Template> {
		return this.templateRepository.updateTemplate(template)
	}

	async deleteTemplate(id: string): Promise<void> {
		return this.templateRepository.deleteTemplate(id)
	}

	async convertTemplateToString(template: Template): Promise<string> {
		return this.templateRepository.convertTemplateToString(template)
	}
}
