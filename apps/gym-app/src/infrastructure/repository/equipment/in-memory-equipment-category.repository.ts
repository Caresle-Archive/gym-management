import { EquipmentCategory } from "@/domain/entities/equipment"
import { EquipmentCategoryRepository } from "@/domain/repositories/equipment.repository"

let equipmentCategoryList: EquipmentCategory[] = [
	{
		id: "1",
		name: "Category 1",
	},
]

export class InMemoryEquipmentCategoryRepository
	implements EquipmentCategoryRepository
{
	getAll(): Promise<EquipmentCategory[]> {
		return new Promise(resolve => {
			setTimeout(() => {
				resolve(equipmentCategoryList)
			}, 1000)
		})
	}

	getById(id: string): Promise<EquipmentCategory | null> {
		return new Promise(resolve => {
			setTimeout(() => {
				const item = equipmentCategoryList.find(item => item.id === id)
				resolve(item ?? null)
			}, 1000)
		})
	}

	create(equipmentCategory: EquipmentCategory): Promise<EquipmentCategory> {
		return new Promise(resolve => {
			setTimeout(() => {
				equipmentCategory.id = `new-${Date.now()}`
				equipmentCategoryList.push(equipmentCategory)
				resolve(equipmentCategory)
			}, 1000)
		})
	}

	update(
		equipmentCategory: EquipmentCategory,
	): Promise<EquipmentCategory | null> {
		return new Promise(resolve => {
			setTimeout(() => {
				const itemIndex = equipmentCategoryList.findIndex(
					item => item.id === equipmentCategory.id,
				)
				if (itemIndex === -1) {
					resolve(null)
				}
				equipmentCategoryList = equipmentCategoryList.map(item => {
					if (item.id === equipmentCategory.id) {
						return equipmentCategory
					}
					return item
				})
				resolve(equipmentCategory)
			}, 1000)
		})
	}

	delete(id: string): Promise<void> {
		return new Promise(resolve => {
			setTimeout(() => {
				equipmentCategoryList = equipmentCategoryList.filter(
					item => item.id !== id,
				)
				resolve()
			}, 1000)
		})
	}
}
