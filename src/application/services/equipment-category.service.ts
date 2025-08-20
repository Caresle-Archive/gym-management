import { EquipmentCategory } from "@/domain/entities/equipment"
import { EquipmentCategoryRepository } from "@/domain/repositories/equipment.repository"
import { ApiEquipmentCategoryRepository } from "@/infrastructure/repository/equipment/api-equipment-category.repository"
import { InMemoryEquipmentCategoryRepository } from "@/infrastructure/repository/equipment/in-memory-equipment-category.repository"

class EquipmentCategoryService {
	constructor(
		private equipmentCategoryRepository: EquipmentCategoryRepository,
	) {}

	getAll(): Promise<EquipmentCategory[]> {
		return this.equipmentCategoryRepository.getAll()
	}

	getById(id: string): Promise<EquipmentCategory | null> {
		return this.equipmentCategoryRepository.getById(id)
	}

	create(equipmentCategory: EquipmentCategory): Promise<EquipmentCategory> {
		return this.equipmentCategoryRepository.create(equipmentCategory)
	}

	update(
		equipmentCategory: EquipmentCategory,
	): Promise<EquipmentCategory | null> {
		return this.equipmentCategoryRepository.update(equipmentCategory)
	}

	delete(id: string): Promise<void> {
		return this.equipmentCategoryRepository.delete(id)
	}
}

export const equipmentCategoryService = new EquipmentCategoryService(
	new InMemoryEquipmentCategoryRepository(),
)

export const equipmentCategoryConsumer = new EquipmentCategoryService(
	new ApiEquipmentCategoryRepository(),
)
