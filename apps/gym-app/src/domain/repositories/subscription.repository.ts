import { Subscription, SubscriptionHistory } from "../entities/subscription"

export interface SubscriptionRepository {
	getAll(): Promise<Subscription[]>
	getAllByClientId(clientId: string): Promise<Subscription[]>
	getById(id: string): Promise<Subscription | null>
	create(subscription: Subscription): Promise<Subscription>
	update(subscription: Subscription): Promise<Subscription | null>
	delete(id: string): Promise<void>
}

export interface SubscriptionHistoryRepository {
	getHistoryByClientId(clientId: string): Promise<SubscriptionHistory[]>
}
