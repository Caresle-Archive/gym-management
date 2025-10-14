import { Invoice } from "../entities/invoice"

export interface InvoiceRepository {
	getAll(): Promise<Invoice[]>
	getById(id: string): Promise<Invoice | null>
	create(invoice: Invoice): Promise<Invoice>
	update(invoice: Invoice): Promise<Invoice>
	delete(id: string): Promise<void>
}
