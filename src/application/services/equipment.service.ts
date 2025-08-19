import { Equipment } from "@/domain/entities/equipment"
import { EquipmentRepository } from "@/domain/repositories/equipment.repository"
import { InMemoryEquipmentRepository } from "@/infrastructure/repository/equipment/in-memory-equipment.repository"

class EquipmentService implements EquipmentRepository {
	constructor(private equipmentRepository: EquipmentRepository) {}

	getAll(): Promise<Equipment[]> {
		return this.equipmentRepository.getAll()
	}

	getById(id: string): Promise<Equipment | null> {
		return this.equipmentRepository.getById(id)
	}

	create(equipment: Equipment): Promise<Equipment> {
		return this.equipmentRepository.create(equipment)
	}

	update(equipment: Equipment): Promise<Equipment | null> {
		return this.equipmentRepository.update(equipment)
	}

	delete(id: string): Promise<void> {
		return this.equipmentRepository.delete(id)
	}
}

export const equipmentService = new EquipmentService(
	new InMemoryEquipmentRepository(),
)
