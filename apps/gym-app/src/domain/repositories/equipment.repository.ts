import {
	Equipment,
	EquipmentCategory,
	EquipmentFile,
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
	/**
	 * This method save the record of the uploaded file in the database. For
	 * saving the database in their corresponding storage, please use the corresponding `StorageService`.
	 * @param { EquipmentFile } fileData
	 */
	uploadImage(fileData: EquipmentFile): Promise<boolean>
}
