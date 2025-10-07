import { Invoice } from "@/domain/entities/invoice"

export class InvoiceMapper {
	static fromJson(json: Record<string, any>): Invoice {
		return {
			id: json.id,
			clientId: json.clientId,
			clientName: json.clientName,
			amount: json.amount,
			currency: json.currency,
			generatedDate: new Date(json.generatedDate),
			subscriptionStartDate: new Date(json.subscriptionStartDate),
			subscriptionEndDate: new Date(json.subscriptionEndDate),
			membership: json.membership,
			filePath: json.filePath || null,
		}
	}

	static fromRecord(record: Record<string, any>): Invoice {
		return {
			id: `${record.translog_invoice_id}`,
			clientId: record.client_id,
			clientName: record.client_name,
			amount: record.amount,
			currency: record.currency,
			generatedDate: new Date(record.generated_date),
			subscriptionStartDate: new Date(record.subscription_start_date),
			subscriptionEndDate: new Date(record.subscription_end_date),
			membership: record.membership,
			filePath: record.file_path || null,
		}
	}
}
