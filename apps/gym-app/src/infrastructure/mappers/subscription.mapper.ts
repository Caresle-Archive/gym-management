import {
	Subscription,
	SubscriptionHistory,
} from "@/domain/entities/subscription"
import { MembershipMapper } from "./membership.mapper"

export class SubscriptionMapper {
	static fromJson(json: Record<string, any>): Subscription {
		return {
			id: json.id,
			clientId: json.clientId,
			planId: json.planId,
			price: json.price,
			status: json.status,
			startDate: new Date(json.startDate),
			endDate: new Date(json.endDate) || null,
			autoRenew: json.autoRenew,
			membership: json.membership || null,
		}
	}

	static fromRecord(record: Record<string, any>): Subscription {
		const membership = record.membership
			? MembershipMapper.fromRecord(record.membership)
			: null

		return {
			id: `${record.subscription_id}`,
			clientId: `${record.client_id}`,
			planId: `${record.membership_id}`,
			status: record.status,
			startDate: new Date(record.start_date),
			endDate: record.end_date ? new Date(record.end_date) : null,
			autoRenew: Boolean(record.auto_renew),
			price: record.price_specified,
			membership,
		}
	}
}

export class SubscriptionHistoryMapper {
	static fromRecord(record: Record<string, any>): SubscriptionHistory {
		return {
			translogSubscriptionId: `${record.translog_subscription_id}`,
			clientName: record.client_name,
			email: record.email,
			phone: record.phone,
			membership: record.membership,
			price: record.price,
			currency: record.currency,
			subscriptionStartDate: record.subscription_start_date
				? new Date(record.subscription_start_date)
				: null,
			subscriptionEndDate: record.subscription_end_date
				? new Date(record.subscription_end_date)
				: null,
			subscriptionStatus: record.subscription_status,
			autoRenew: Boolean(record.auto_renew),
			paymentStatus: record.payment_status,
			paymentDate: record.payment_date ? new Date(record.payment_date) : null,
		}
	}
}
