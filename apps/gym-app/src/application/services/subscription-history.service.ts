import { SubscriptionHistoryRepository } from "@/domain/repositories/subscription.repository"

export class SubscriptionHistoryService {
	constructor(private repository: SubscriptionHistoryRepository) {}

	getHistoryByClientId(clientId: string) {
		return this.repository.getHistoryByClientId(clientId)
	}
}
