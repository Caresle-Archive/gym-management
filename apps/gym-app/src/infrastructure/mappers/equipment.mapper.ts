import { maintenanceStatus } from "@/constants/maintenanceActions"
import {
	Equipment,
	EquipmentCategory,
	EquipmentHistory,
	EquipmentHistoryMeta,
	EquipmentHistoryQuickLog,
	EquipmentHistoryReportIssue,
	EquipmentHistorySchedule,
} from "@/domain/entities/equipment"

export class EquipmentMapper {
	static fromJson(json: Record<string, any>): Equipment {
		const category: EquipmentCategory = EquipmentCategoryMapper.fromJson(
			json.category,
		)

		const equipment: Equipment = {
			id: json.id,
			name: json.name,
			category: category,
			location: json.location,
			status: json.status,
			lastMaintenance: json.lastMaintenance,
			nextMaintenance: json.nextMaintenance,
			warrantyActive: json.warrantyActive,
		}

		return equipment
	}

	static fromRecord(record: Record<string, any>): Equipment {
		const category: EquipmentCategory = EquipmentCategoryMapper.fromRecord({
			equipment_category_id: record.equipment_category_id,
			name: record.equipment_category_name,
		})

		return {
			id: `${record.equipment_id}`,
			name: record.name,
			category,
			location: record.location,
			status: record.status,
			lastMaintenance: record.last_maintenance,
			nextMaintenance: record.next_maintenance,
			warrantyActive: record.warranty_active,
		}
	}
}

export class EquipmentCategoryMapper {
	static fromJson(json: Record<string, any>): EquipmentCategory {
		return {
			id: json.id,
			name: json.name,
		}
	}

	static fromRecord(record: Record<string, any>): EquipmentCategory {
		return {
			id: `${record.equipment_category_id}`,
			name: record.name,
		}
	}
}

export class EquipmentHistoryMapper {
	static fromJson(json: Record<string, any>): EquipmentHistory {
		return {
			id: json.id,
			equipmentId: json.equipmentId,
			equipmentName: json.equipmentName,
			status: json.status,
			actionType: json.actionType,
			changeDescription: json.changeDescription,
			changeAt: json.changeAt,
			meta: json.meta,
		}
	}

	static fromRecord(record: Record<string, any>): EquipmentHistory {
		return {
			id: record.id,
			equipmentId: record.equipment_id,
			equipmentName: record.equipment_name,
			status: record.equipment_status,
			actionType: record.action_type,
			changeDescription: record.change_description,
			changeAt: record.change_at,
			meta: EquipmentHistoryMetaMapper.fromRecord(record.meta),
		}
	}
}

class EquipmentHistoryMetaMapper {
	static fromRecord(record: Record<string, any>): EquipmentHistoryMeta | null {
		if (!record || !record.type) return null
		switch (record.type) {
			case maintenanceStatus.scheduled:
				return {
					type: record.type,
					startDate: new Date(record.start_date),
					notes: record.notes,
				} as EquipmentHistorySchedule
			case maintenanceStatus.quickLog:
				return {
					type: record.type,
					workPerformed: record.work_performed,
					timeSpent: record.time_spent,
					notes: record.notes,
					nextMaintenanceDue: record.next_maintenance_due
						? new Date(record.next_maintenance_due)
						: null,
				} as EquipmentHistoryQuickLog
			case maintenanceStatus.issue:
				return {
					type: record.type,
					issueType: record.issue_type,
					priority: record.priority,
					description: record.description,
				} as EquipmentHistoryReportIssue
			default:
				return null
		}
	}
}
