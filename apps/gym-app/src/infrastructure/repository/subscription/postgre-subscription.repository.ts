import { DEFAULT_CURRENCY } from "@/constants/currencies"
import { Subscription } from "@/domain/entities/subscription"
import { SubscriptionRepository } from "@/domain/repositories/subscription.repository"
import { SubscriptionMapper } from "@/infrastructure/mappers/subscription.mapper"
import { queriesSubscriptions } from "@/infrastructure/queries/subscriptions.queries"
import { pgQuery } from "@/lib/pg"

export class PostgreSubscriptionRepository implements SubscriptionRepository {
	async getAll(): Promise<Subscription[]> {
		try {
			const rows = (await pgQuery(queriesSubscriptions.getAll)) ?? []
			const subscriptions = rows.map(row => SubscriptionMapper.fromRecord(row))
			return subscriptions
		} catch (error) {
			console.error(error)
			return []
		}
	}

	async getAllByClientId(clientId: string): Promise<Subscription[]> {
		try {
			const rows =
				(await pgQuery(queriesSubscriptions.getAllByClientId, [clientId])) ?? []
			const subscriptions = rows.map(row => SubscriptionMapper.fromRecord(row))
			return subscriptions
		} catch (error) {
			console.error(error)
			return []
		}
	}

	async getById(id: string): Promise<Subscription | null> {
		try {
			const row = (await pgQuery(queriesSubscriptions.getById, [id]))?.[0]

			if (!row) return null

			const subscription = SubscriptionMapper.fromRecord(row)
			return subscription
		} catch (error) {
			console.error(error)
			return null
		}
	}

	async create(subscription: Subscription): Promise<Subscription> {
		try {
			const row = (
				await pgQuery(queriesSubscriptions.create, [
					subscription.clientId,
					subscription.planId,
					subscription.status,
					subscription.startDate,
					subscription.endDate,
					subscription.autoRenew,
					subscription.price,
					subscription.membership?.currency || DEFAULT_CURRENCY.value,
				])
			)?.[0]

			if (!row) return subscription

			const newSubscription = SubscriptionMapper.fromRecord(row)
			return newSubscription
		} catch (error) {
			console.error(error)
			return subscription
		}
	}

	async update(subscription: Subscription): Promise<Subscription | null> {
		try {
			const row = (
				await pgQuery(queriesSubscriptions.update, [
					subscription.clientId,
					subscription.planId,
					subscription.status,
					subscription.startDate,
					subscription.endDate,
					subscription.autoRenew,
					subscription.id,
				])
			)?.[0]

			if (!row) return null

			const newSubscription = SubscriptionMapper.fromRecord(row)
			return newSubscription
		} catch (error) {
			console.error(error)
			return null
		}
	}

	async delete(id: string): Promise<void> {
		try {
			await pgQuery(queriesSubscriptions.delete, [id])
		} catch (error) {
			console.error(error)
		}
	}
}
