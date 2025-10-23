import { Equipment, EquipmentStatus } from "@/domain/entities/equipment"
import { EquipmentRepository } from "@/domain/repositories/equipment.repository"

export class EquipmentService {
	constructor(private equipmentRepository: EquipmentRepository) {}

	getAll(): Promise<Equipment[]> {
		return this.equipmentRepository.getAll()
	}

	getById(id: string): Promise<Equipment | null> {
		return this.equipmentRepository.getById(id)
	}

	getStatusCounts(): Promise<EquipmentStatus[]> {
		return this.equipmentRepository.getStatusCounts()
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
