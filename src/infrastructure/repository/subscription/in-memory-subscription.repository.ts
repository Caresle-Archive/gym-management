import { Subscription } from "@/domain/entities/subscription"
import { SubscriptionRepository } from "@/domain/repositories/subscription.repository"

let subscriptionList: Subscription[] = [
	{
		id: "1",
		clientId: "1",
		price: 100,
		status: "active",
		endDate: new Date(),
		autoRenew: false,
		planId: "1",
		startDate: new Date(),
	},
	{
		id: "2",
		clientId: "1",
		price: 100,
		status: "expired",
		endDate: new Date(),
		autoRenew: true,
		planId: "1",
		startDate: new Date(),
	},
]

export class InMemorySubscriptionRepository implements SubscriptionRepository {
	getAll(): Promise<Subscription[]> {
		return new Promise(resolve => {
			setTimeout(() => {
				resolve(subscriptionList)
			}, 1000)
		})
	}

	getById(id: string): Promise<Subscription | null> {
		return new Promise(resolve => {
			setTimeout(() => {
				const item = subscriptionList.find(item => item.id === id)
				resolve(item ?? null)
			}, 1000)
		})
	}

	create(subscription: Subscription): Promise<Subscription> {
		return new Promise(resolve => {
			setTimeout(() => {
				subscription.id = `${subscriptionList.length + 1}`
				subscriptionList.push(subscription)
				resolve(subscription)
			}, 1000)
		})
	}

	update(subscription: Subscription): Promise<Subscription | null> {
		return new Promise(resolve => {
			setTimeout(() => {
				const itemIndex = subscriptionList.findIndex(
					item => item.id === subscription.id,
				)
				if (itemIndex === -1) {
					resolve(null)
				}
				subscriptionList = subscriptionList.map(item => {
					if (item.id === subscription.id) {
						return subscription
					}
					return item
				})
				resolve(subscription)
			}, 1000)
		})
	}

	delete(id: string): Promise<void> {
		return new Promise(resolve => {
			setTimeout(() => {
				subscriptionList = subscriptionList.filter(item => item.id !== id)
				resolve()
			}, 1000)
		})
	}
}
