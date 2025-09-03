import { Client } from "./client"

export interface UpcomingPayments {
	id: string
	client: Client
	amount: number
}
