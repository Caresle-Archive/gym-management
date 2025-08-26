import { ApiEquipmentRepository } from "@/infrastructure/repository/equipment/api-equipment.repository"
import { EquipmentService } from "../services/equipment.service"

export const equipmentConsumer = new EquipmentService(
	new ApiEquipmentRepository(),
)
