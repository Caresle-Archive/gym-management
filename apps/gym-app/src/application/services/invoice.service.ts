import { Invoice } from "@/domain/entities/invoice"
import { InvoiceRepository } from "@/domain/repositories/invoice.repository"

export class InvoiceService {
	constructor(private invoiceRepository: InvoiceRepository) {}

	async getAll() {
		return this.invoiceRepository.getAll()
	}

	async getById(id: string) {
		return this.invoiceRepository.getById(id)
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
}
