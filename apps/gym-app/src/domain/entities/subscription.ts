export interface Subscription {
	id: string
	clientId: string
	planId: string
	price: number
	status: string
	startDate: Date
	endDate: Date | null
	autoRenew: boolean
}
