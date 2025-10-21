import { Membership } from "./membership"

export interface Subscription {
	id: string
	clientId: string
	planId: string
	price: number
	status: string
	startDate: Date
	endDate: Date | null
	autoRenew: boolean
	membership: Membership | null
}

export interface SubscriptionHistory {
	translogSubscriptionId: string
	clientName: string
	email: string
	phone: string
	membership: string
	price: number
	currency: string
	subscriptionStartDate: Date | null
	subscriptionEndDate: Date | null
	subscriptionStatus: string
	autoRenew: boolean
	paymentStatus: string
	paymentDate: Date | null
}
