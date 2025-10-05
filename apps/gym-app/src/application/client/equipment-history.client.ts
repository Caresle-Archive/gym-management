import { ApiEquipmentHistoryRepository } from "@/infrastructure/repository/equipment/api-equipment-history.repository"
import { EquipmentHistoryService } from "../services/equipment-history.service"

export const equipmentHistoryConsumer = new EquipmentHistoryService(
	new ApiEquipmentHistoryRepository(),
)
