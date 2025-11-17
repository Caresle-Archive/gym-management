import { Template } from "@/domain/entities/template"

export class TemplateMapper {
	static fromRecord(record: Record<string, any>): Template {
		return {
			id: record.template_id,
			name: record.name,
			content: record.content,
			metadata: {
				primaryColor: record.primary_color,
				secondaryColor: record.secondary_color,
				fontFamily: record.font_family,
				fontSize: record.font_size,
				logoUrl: record.logo_url,
				companyName: record.company_name,
				companyAddress: record.company_address,
				companyEmail: record.company_email,
				companyPhone: record.company_phone,
			},
		}
	}
}
