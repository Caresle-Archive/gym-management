export interface Invoice {
	id: string
	clientId: string
	clientName: string
	amount: number
	currency: string
	generatedDate: Date
	subscriptionStartDate: Date
	subscriptionEndDate: Date
	membership: string
	filePath: string | null
}

export interface InvoiceMonthSummary {
	month: number
	year: number
	totalPaid: number
	totalPending: number
	totalOverdue: number
}

export type InvoiceMediaMethod = "email" | "whatsapp" | "telegram"
