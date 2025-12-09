import { Invoice, InvoiceMediaMethod } from "@/domain/entities/invoice"
import { InvoiceRepository } from "@/domain/repositories/invoice.repository"
import { invoiceFacade } from "../facades/invoice-share.facade"

export class InvoiceService {
	constructor(private invoiceRepository: InvoiceRepository) {}

	async getAll() {
		return this.invoiceRepository.getAll()
	}

	async getById(id: string) {
		return this.invoiceRepository.getById(id)
	}

	async getMonthlyInvoiceSummary(month: number, year: number) {
		return this.invoiceRepository.getMonthlyInvoiceSummary(month, year)
	}

	async create(invoice: Invoice) {
		return this.invoiceRepository.create(invoice)
	}

	async update(invoice: Invoice) {
		return this.invoiceRepository.update(invoice)
	}

	async delete(id: string) {
		return this.invoiceRepository.delete(id)
	}

	async sendInvoice(invoiceId: string, media: InvoiceMediaMethod) {
		await this.invoiceRepository.sendInvoice(invoiceId, media)
	}

	async downloadInvoice(invoiceId: string): Promise<Blob> {
		return this.invoiceRepository.downloadInvoice(invoiceId)
	}
}
