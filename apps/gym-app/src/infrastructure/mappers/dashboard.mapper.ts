import { RecentActivity } from "@/domain/entities/recent-activity"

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
}
