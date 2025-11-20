import { Template } from "@/domain/entities/template"

export class TemplateMapper {
	static fromRecord(record: Record<string, any>): Template {
		const meta = record.meta
		return {
			id: record.template_id,
			name: record.name,
			content: record.content,
			metadata: {
				primaryColor: meta?.primary_color || "#000000",
				secondaryColor: meta?.secondary_color || "#ffffff",
				fontFamily: meta?.font_family || "sans-serif",
				fontSize: meta?.font_size || "16px",
				logoUrl: meta?.logo_url || null,
				companyName: meta?.company_name || null,
				companyAddress: meta?.company_address || null,
				companyEmail: meta?.company_email || null,
				companyPhone: meta?.company_phone || null,
			},
		}
	}
}
