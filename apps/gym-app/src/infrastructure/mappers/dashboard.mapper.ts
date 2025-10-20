import { RecentActivity } from "@/domain/entities/recent-activity"
import { TopCardDashboard } from "@/domain/entities/top-card-dashboard"
import { UpcomingPayments } from "@/domain/entities/upcoming-payments"
import { ClientMapper } from "./client.mapper"

export class DashboardMapper {
	static fromRecordToRecentActivity(
		record: Record<string, any>,
	): RecentActivity {
		return {
			id: record.id,
			title: record.action_type,
			value: record.description,
			createdAt: new Date(record.stamp),
		}
	}

	static fromRecordToTopCardDashboard(
		record: Record<string, any>,
	): TopCardDashboard {
		return {
			totalMembers: {
				value: record.total_members,
				notes: "",
			},
			activeSubscriptions: {
				value: record.total_subscriptions,
				notes: "",
			},
			equipmentStatus: {
				value: "",
				notes: "",
			},
			monthlyRevenue: {
				value: record.monthly_revenue,
				notes: "",
			},
		}
	}

	static fromRecordToUpcomingPayments(
		record: Record<string, any>,
	): UpcomingPayments {
		return {
			id: `${record.translog_payment_id}`,
			amount: record.price,
			client: ClientMapper.fromRecord(record.client?.[0] || {}),
		}
	}
}
