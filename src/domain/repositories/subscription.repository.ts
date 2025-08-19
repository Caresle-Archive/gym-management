import { Subscription } from "../entities/subscription"

export interface SubscriptionRepository {
	getAll(): Promise<Subscription[]>
	getById(id: string): Promise<Subscription | null>
	create(subscription: Subscription): Promise<Subscription>
	update(subscription: Subscription): Promise<Subscription | null>
	delete(id: string): Promise<void>
}
