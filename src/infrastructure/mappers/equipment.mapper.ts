import { Equipment } from "@/domain/entities/equipment"

export class EquipmentMapper {
	static fromJson(json: Record<string, any>): Equipment {
		const equipment: Equipment = {
			id: json.id,
			name: json.name,
			category: json.category,
			location: json.location,
			status: json.status,
			lastMaintenance: json.lastMaintenance,
			nextMaintenance: json.nextMaintenance,
			warrantyActive: json.warrantyActive,
		}

		return equipment
	}
}
