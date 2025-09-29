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

	static fromRecord(record: Record<string, any>): Subscription {
		return {
			id: `${record.subscription_id}`,
			clientId: `${record.client_id}`,
			planId: `${record.membership_id}`,
			status: record.status,
			startDate: new Date(record.start_date),
			endDate: record.end_date ? new Date(record.end_date) : null,
			autoRenew: Boolean(record.auto_renew),
			price: 0,
		}
	}
}
