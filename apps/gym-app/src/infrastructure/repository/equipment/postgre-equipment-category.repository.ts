import { EquipmentCategory } from "@/domain/entities/equipment"
import { EquipmentCategoryRepository } from "@/domain/repositories/equipment.repository"
import { EquipmentCategoryMapper } from "@/infrastructure/mappers/equipment.mapper"
import { queriesEquipmentCategory } from "@/infrastructure/queries/equipment-category.queries"
import { pgQuery } from "@/lib/pg"

export class PostgreEquipmentCategoryRepository
	implements EquipmentCategoryRepository
{
	async getAll(): Promise<EquipmentCategory[]> {
		try {
			const rows = (await pgQuery(queriesEquipmentCategory.getAll)) ?? []
			const equipmentCategories = rows.map(row =>
				EquipmentCategoryMapper.fromRecord(row),
			)
			return equipmentCategories
		} catch (error) {
			console.error(error)
			return []
		}
	}

	async getById(id: string): Promise<EquipmentCategory | null> {
		try {
			const row = (await pgQuery(queriesEquipmentCategory.getById, [id]))?.[0]

			if (!row) return null

			const equipmentCategory = EquipmentCategoryMapper.fromRecord(row)
			return equipmentCategory
		} catch (error) {
			console.error(error)
			return null
		}
	}

	async create(
		equipmentCategory: EquipmentCategory,
	): Promise<EquipmentCategory> {
		try {
			const row = (
				await pgQuery(queriesEquipmentCategory.create, [equipmentCategory.name])
			)?.[0]

			if (!row) return equipmentCategory

			const newEquipmentCategory = EquipmentCategoryMapper.fromRecord(row)
			return newEquipmentCategory
		} catch (error) {
			console.error(error)
			return equipmentCategory
		}
	}

	async update(
		equipmentCategory: EquipmentCategory,
	): Promise<EquipmentCategory | null> {
		try {
			const row = (
				await pgQuery(queriesEquipmentCategory.update, [
					equipmentCategory.name,
					equipmentCategory.id,
				])
			)?.[0]

			if (!row) return null

			const newEquipmentCategory = EquipmentCategoryMapper.fromRecord(row)
			return newEquipmentCategory
		} catch (error) {
			console.error(error)
			return null
		}
	}

	async delete(id: string): Promise<void> {
		try {
			await pgQuery(queriesEquipmentCategory.delete, [id])
		} catch (error) {
			console.error(error)
		}
	}
}
