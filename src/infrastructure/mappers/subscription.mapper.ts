import { Subscription } from "@/domain/entities/subscription"

export class SubscriptionMapper {
	static fromJson(json: Record<string, any>): Subscription {
		return {
			id: json.id,
			clientId: json.clientId,
			planId: json.planId,
			price: json.price,
			status: json.status,
			startDate: json.startDate,
			endDate: json.endDate,
			autoRenew: json.autoRenew,
		}
	}
}
