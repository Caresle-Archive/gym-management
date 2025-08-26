import { ApiEquipmentCategoryRepository } from "@/infrastructure/repository/equipment/api-equipment-category.repository"
import { EquipmentCategoryService } from "../services/equipment-category.service"

export const equipmentCategoryConsumer = new EquipmentCategoryService(
	new ApiEquipmentCategoryRepository(),
)
