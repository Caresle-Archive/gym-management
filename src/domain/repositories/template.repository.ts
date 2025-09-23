import { Template } from "../entities/template"

/*
This repository is intended for managing invoice templates in the applicaiton.
Providing methods for creating, updating, retrieving, and deleting templates.

Also includes conversion of templates to String format for other repositories to use
like `PDFRepository` for generating PDFs from templates.
*/
export interface TemplateRepository {
	convertTemplateToString(template: Template): Promise<string>
	createTemplate(template: Omit<Template, "id">): Promise<Template>
	updateTemplate(template: Template): Promise<Template>
	getTemplateById(id: string): Promise<Template | null>
	getAllTemplates(): Promise<Template[]>
	deleteTemplate(id: string): Promise<void>
}
