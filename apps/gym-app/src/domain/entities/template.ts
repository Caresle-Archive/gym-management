export interface TemplateMetadata {
	primaryColor: string
	secondaryColor: string
	fontFamily: string
	fontSize: string
	logoUrl?: string
	companyName?: string
	companyAddress?: string
	companyEmail?: string
	companyPhone?: string
}

export interface Template {
	id: string
	name: string
	content: string
	metadata: TemplateMetadata | null
}
