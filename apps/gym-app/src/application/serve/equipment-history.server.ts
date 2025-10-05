import { PostgreEquipmentHistoryRepository } from "@/infrastructure/repository/equipment/postgre-equipment-history.repository"
import { EquipmentHistoryService } from "../services/equipment-history.service"

export const equipmentHistoryService = new EquipmentHistoryService(
	new PostgreEquipmentHistoryRepository(),
)
