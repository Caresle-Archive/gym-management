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
