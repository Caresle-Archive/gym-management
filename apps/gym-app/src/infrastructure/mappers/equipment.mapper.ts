import { Equipment, EquipmentCategory } from "@/domain/entities/equipment"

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
