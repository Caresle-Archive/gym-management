import { Template } from "@/domain/entities/template"
import { TemplateRepository } from "@/domain/repositories/template.repository"
import { TemplateMapper } from "@/infrastructure/mappers/template.mapper"
import { queriesTemplate } from "@/infrastructure/queries/template.queries"
import { pgQuery } from "@/lib/pg"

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

	async createTemplate(template: Omit<Template, "id">): Promise<Template> {
		const emptyTemplate: Template = {
			content: "",
			id: "",
			name: template.name,
			metadata: null,
		}
		try {
			const headerRow = await pgQuery(queriesTemplate.createTemplateHeader, [
				template.name,
			])

			if (!headerRow) return emptyTemplate

			const createdHeader = TemplateMapper.fromRecord(headerRow[0])

			await pgQuery(queriesTemplate.createTemplateDetail, [
				createdHeader.id,
				"Default Detail",
			])

			return createdHeader
		} catch (error) {
			console.error("Error creating template:", error)
			return emptyTemplate
		}
	}

	async updateTemplate(template: Template): Promise<Template> {
		try {
			const updatedMetadata = (
				await pgQuery(queriesTemplate.updateTemplateDetail, [
					template.metadata?.primaryColor || "#000000",
					template.metadata?.secondaryColor || "#ffffff",
					template.metadata?.fontFamily || "sans-serif",
					template.metadata?.logoUrl || null,
					template.metadata?.companyName || null,
					template.metadata?.companyAddress || null,
					template.metadata?.companyPhone || null,
					template.metadata?.companyEmail || null,
					template.id,
				])
			)?.[0]

			if (!updatedMetadata) return template

			const newTemplate = await this.getTemplateById(template.id)
			return newTemplate || template
		} catch (error) {
			console.error("Error updating template:", error)
			return template
		}
	}

	async getTemplateById(id: string): Promise<Template | null> {
		try {
			const row = (await pgQuery(queriesTemplate.getById, [id]))?.[0] || null

			if (!row) return null

			return TemplateMapper.fromRecord(row)
		} catch (error) {
			console.error("Error fetching template by ID:", error)
			return null
		}
	}

	async getAllTemplates(): Promise<Template[]> {
		try {
			const rows = await pgQuery(queriesTemplate.getAll)

			if (!rows) return []

			return rows.map(record => TemplateMapper.fromRecord(record))
		} catch (error) {
			console.error("Error fetching templates:", error)
			return []
		}
	}

	deleteTemplate(id: string): Promise<void> {
		throw new Error("Method not implemented.")
	}
}
