import { Subscription } from "@/domain/entities/subscription"
import { SubscriptionRepository } from "@/domain/repositories/subscription.repository"

export class SubscriptionService {
	constructor(private subscriptionRepository: SubscriptionRepository) {}

	getAll(): Promise<Subscription[]> {
		return this.subscriptionRepository.getAll()
	}

	getAllByClientId(clientId: string): Promise<Subscription[]> {
		return this.subscriptionRepository.getAllByClientId(clientId)
	}

	getById(id: string): Promise<Subscription | null> {
		return this.subscriptionRepository.getById(id)
	}

	create(subscription: Subscription): Promise<Subscription> {
		return this.subscriptionRepository.create(subscription)
	}

	update(subscription: Subscription): Promise<Subscription | null> {
		return this.subscriptionRepository.update(subscription)
	}

	delete(id: string): Promise<void> {
		return this.subscriptionRepository.delete(id)
	}
}
