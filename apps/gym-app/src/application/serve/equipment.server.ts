import { PostgreEquipmentRepository } from "@/infrastructure/repository/equipment/postgre-equipment.repository"
import { EquipmentService } from "../services/equipment.service"

export const equipmentService = new EquipmentService(
	new PostgreEquipmentRepository(),
)
