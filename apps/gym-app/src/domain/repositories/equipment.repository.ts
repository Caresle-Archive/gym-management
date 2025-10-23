import {
	Equipment,
	EquipmentCategory,
	EquipmentHistory,
	EquipmentStatus,
} from "../entities/equipment"

export interface EquipmentRepository {
	getAll(): Promise<Equipment[]>
	getById(id: string): Promise<Equipment | null>
	getStatusCounts(): Promise<EquipmentStatus[]>
	create(equipment: Equipment): Promise<Equipment>
	update(equipment: Equipment): Promise<Equipment | null>
	delete(id: string): Promise<void>
}

export interface EquipmentCategoryRepository {
	getAll(): Promise<EquipmentCategory[]>
	getById(id: string): Promise<EquipmentCategory | null>
	create(equipmentCategory: EquipmentCategory): Promise<EquipmentCategory>
	update(
		equipmentCategory: EquipmentCategory,
	): Promise<EquipmentCategory | null>
	delete(id: string): Promise<void>
}

export interface EquipmentHistoryRepository {
	getHistoryByEquipmentName(name: string): Promise<EquipmentHistory[]>
	createHistory(history: EquipmentHistory): Promise<EquipmentHistory>
	deleteHistory(id: string): Promise<void>
}
