import { EquipmentFile, EquipmentHistory } from "@/domain/entities/equipment"
import { EquipmentHistoryRepository } from "@/domain/repositories/equipment.repository"

export class EquipmentHistoryService {
	constructor(private equipmentHistoryRepository: EquipmentHistoryRepository) {}

	getHistoryByEquipmentName(name: string) {
		return this.equipmentHistoryRepository.getHistoryByEquipmentName(name)
	}

	createHistory(history: EquipmentHistory) {
		return this.equipmentHistoryRepository.createHistory(history)
	}

	deleteHistory(id: string) {
		return this.equipmentHistoryRepository.deleteHistory(id)
	}

	uploadImage(fileData: EquipmentFile) {
		return this.equipmentHistoryRepository.uploadImage(fileData)
	}
}
