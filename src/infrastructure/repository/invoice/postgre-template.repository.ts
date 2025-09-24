import { Template } from "@/domain/entities/template"
import { TemplateRepository } from "@/domain/repositories/template.repository"

export class PostgreTemplateRepository implements TemplateRepository {
	async convertTemplateToString(template: Template): Promise<string> {
		return `
            <html>
                <head>
                    <title>This is a placeholder</title>
                </head>
                <body>
                    <h1>Placeholder Template</h1>
                </body>
            </html>
        `
	}

	createTemplate(template: Omit<Template, "id">): Promise<Template> {
		throw new Error("Method not implemented.")
	}

	updateTemplate(template: Template): Promise<Template> {
		throw new Error("Method not implemented.")
	}

	async getTemplateById(id: string): Promise<Template | null> {
		return {} as Template
	}

	getAllTemplates(): Promise<Template[]> {
		throw new Error("Method not implemented.")
	}

	deleteTemplate(id: string): Promise<void> {
		throw new Error("Method not implemented.")
	}
}
