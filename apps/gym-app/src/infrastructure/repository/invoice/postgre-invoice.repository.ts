import {
	Invoice,
	InvoiceMediaMethod,
	InvoiceMonthSummary,
} from "@/domain/entities/invoice"
import { InvoiceRepository } from "@/domain/repositories/invoice.repository"
import { InvoiceMapper } from "@/infrastructure/mappers/invoice.mapper"
import { queriesInvoice } from "@/infrastructure/queries/invoice.queries"
import { pgQuery } from "@/lib/pg"

export class PostgreInvoiceRepository implements InvoiceRepository {
	async getAll(): Promise<Invoice[]> {
		try {
			const rows = (await pgQuery(queriesInvoice.getAll)) ?? []
			const invoices = rows.map(row => InvoiceMapper.fromRecord(row))
			return invoices
		} catch (error) {
			console.error(error)
			return []
		}
	}

	async getById(id: string): Promise<Invoice | null> {
		try {
			const row = (await pgQuery(queriesInvoice.getById, [id]))?.[0]

			if (!row) return null

			const invoice = InvoiceMapper.fromRecord(row)
			return invoice
		} catch (error) {
			console.error(error)
			return null
		}
	}

	async getMonthlyInvoiceSummary(
		month: number,
		year: number,
	): Promise<InvoiceMonthSummary> {
		try {
			return {
				month,
				year,
				totalOverdue: 0,
				totalPending: 0,
				totalPaid: 0,
			}
		} catch (error) {
			console.error(error)
			return {
				month,
				year,
				totalOverdue: 0,
				totalPending: 0,
				totalPaid: 0,
			}
		}
	}

	async create(invoice: Invoice): Promise<Invoice> {
		try {
			const row = (
				await pgQuery(queriesInvoice.create, [
					invoice.clientId,
					invoice.clientName,
					invoice.amount,
					invoice.currency,
					invoice.subscriptionStartDate,
					invoice.subscriptionEndDate,
					invoice.membership,
					invoice.filePath,
				])
			)?.[0]

			if (!row) return invoice

			return InvoiceMapper.fromRecord(row)
		} catch (error) {
			console.error(error)
			return invoice
		}
	}

	async update(invoice: Invoice): Promise<Invoice> {
		try {
			const row = (
				await pgQuery(queriesInvoice.update, [
					invoice.clientId,
					invoice.clientName,
					invoice.amount,
					invoice.currency,
					invoice.subscriptionStartDate,
					invoice.subscriptionEndDate,
					invoice.membership,
					invoice.filePath,
					invoice.id,
				])
			)?.[0]

			if (!row) return invoice

			return InvoiceMapper.fromRecord(row)
		} catch (error) {
			console.error(error)
			return invoice
		}
	}

	async delete(id: string): Promise<void> {
		try {
			await pgQuery(queriesInvoice.delete, [id])
		} catch (error) {
			console.error(error)
		}
	}

	sendInvoice(id: string, media: InvoiceMediaMethod): Promise<void> {
		throw new Error("Method implemented by the facade")
	}

	async downloadInvoice(id: string): Promise<Blob> {
		try {
			return new Blob()
		} catch (error) {
			console.error(error)
			return new Blob()
		}
	}
}
