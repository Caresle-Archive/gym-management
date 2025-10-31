import { TemplateRepository } from "@/domain/repositories/template.repository"
import { PDFRepository } from "@/domain/repositories/pdf.repository"
import { ShareMediaRepository } from "@/domain/repositories/share-media.repository"
import { NotFoundTemplateError } from "@/domain/errors/template/not-found-template.error"
import { FailedGeneratePDFError } from "@/domain/errors/pdf/failed-generate-pdf.error"
import { PostgreTemplateRepository } from "@/infrastructure/repository/invoice/postgre-template.repository"
import { PuppeteerPDFRepository } from "@/infrastructure/repository/invoice/puppeteer-pdf.repository"
import { EmailShareMediaRepository } from "@/infrastructure/repository/share-media/email-share-media.repository"
import { WhatsAppShareMediaRepository } from "@/infrastructure/repository/share-media/whatsapp-share-media.repository"
import { TelegramShareMediaRepository } from "@/infrastructure/repository/share-media/telegram-share-media.repository"

export interface InvoiceShareFacade {
	shareInvoice(
		templateId: string,
		recipient: string,
		mediaType?: "email" | "whatsapp" | "telegram",
		options?: object,
	): Promise<boolean | Error>

	generatePDFByTemplate(templateId: string): Promise<Buffer | Error>
}

export class InvoiceShareFacadeImpl implements InvoiceShareFacade {
	constructor(
		private templateRepo: TemplateRepository,
		private pdfRepo: PDFRepository,
		private mediaRepos?: Record<
			"email" | "whatsapp" | "telegram",
			ShareMediaRepository
		>,
	) {}

	async shareInvoice(
		templateId: string,
		recipient: string,
		mediaType: "email" | "whatsapp" | "telegram",
		options?: object,
	): Promise<boolean | Error> {
		// Load template
		const template = await this.templateRepo.getTemplateById(templateId)
		if (!template) return new Error("Template not found")

		// Convert template to string
		const html = await this.templateRepo.convertTemplateToString(template)

		// Generate PDF
		const pdfBuffer = await this.pdfRepo.generatePDF(html)
		if (pdfBuffer instanceof Error) return pdfBuffer

		// Send PDF via selected media
		const repo = this.mediaRepos?.[mediaType]
		if (!repo) return new Error("Media type not supported")

		return repo.sendPDF(pdfBuffer, recipient, options)
	}

	async generatePDFByTemplate(templateId: string): Promise<Buffer | Error> {
		try {
			const template = await this.templateRepo.getTemplateById(templateId)
			if (!template) return new NotFoundTemplateError()

			const html = await this.templateRepo.convertTemplateToString(template)
			const pdfBuffer = await this.pdfRepo.generatePDF(html)

			if (pdfBuffer instanceof Error) return new FailedGeneratePDFError()

			return pdfBuffer
		} catch (error) {
			console.error("Error generating PDF by template:", error)
			return new FailedGeneratePDFError()
		}
	}
}

const mediaRepositories: Record<
	"email" | "whatsapp" | "telegram",
	ShareMediaRepository
> = {
	email: new EmailShareMediaRepository(),
	whatsapp: new WhatsAppShareMediaRepository(),
	telegram: new TelegramShareMediaRepository(),
}

export const invoiceFacade = new InvoiceShareFacadeImpl(
	new PostgreTemplateRepository(),
	new PuppeteerPDFRepository(),
	mediaRepositories,
)
