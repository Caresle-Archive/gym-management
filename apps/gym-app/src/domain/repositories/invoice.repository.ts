import {
	Invoice,
	InvoiceMediaMethod,
	InvoiceMonthSummary,
} from "../entities/invoice"

export interface InvoiceRepository {
	getAll(): Promise<Invoice[]>
	getById(id: string): Promise<Invoice | null>
	getMonthlyInvoiceSummary(
		month: number,
		year: number,
	): Promise<InvoiceMonthSummary>
	create(invoice: Invoice): Promise<Invoice>
	update(invoice: Invoice): Promise<Invoice>
	delete(id: string): Promise<void>
	sendInvoice(id: string, media: InvoiceMediaMethod): Promise<void>
	downloadInvoice(id: string): Promise<Blob>
}
