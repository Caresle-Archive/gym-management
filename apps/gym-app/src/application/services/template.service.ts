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
}
