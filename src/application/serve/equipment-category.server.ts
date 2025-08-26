import { PostgreEquipmentCategoryRepository } from "@/infrastructure/repository/equipment/postgre-equipment-category.repository"
import { EquipmentCategoryService } from "../services/equipment-category.service"

export const equipmentCategoryService = new EquipmentCategoryService(
	new PostgreEquipmentCategoryRepository(),
)
