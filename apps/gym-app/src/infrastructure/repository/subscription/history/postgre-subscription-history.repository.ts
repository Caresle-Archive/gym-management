import { SubscriptionHistory } from "@/domain/entities/subscription"
import { SubscriptionHistoryRepository } from "@/domain/repositories/subscription.repository"
import { SubscriptionHistoryMapper } from "@/infrastructure/mappers/subscription.mapper"
import { queriesSubscriptionsHistory } from "@/infrastructure/queries/subscriptions-history.queries"
import { pgQuery } from "@/lib/pg"

export class PostgreSubscriptionHistoryRepository
	implements SubscriptionHistoryRepository
{
	async getHistoryByClientId(clientId: string): Promise<SubscriptionHistory[]> {
		try {
			const rows = await pgQuery(
				queriesSubscriptionsHistory.getHistoryByClientId,
				[clientId],
			)
			if (!rows) return []

			const history = rows.map(row => SubscriptionHistoryMapper.fromRecord(row))

			return history
		} catch (error) {
			console.error("Error fetching subscription history:", error)
			return []
		}
	}
}
