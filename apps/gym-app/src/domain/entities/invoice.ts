export interface Invoice {
	id: string
	clientName: string
	amount: number
	currency: string
	generatedDate: Date
	subscriptionStartDate: Date
	subscriptionEndDate: Date
	membership: string
	filePath: string | null
}
