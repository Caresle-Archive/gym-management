import { Equipment, EquipmentStatus } from "@/domain/entities/equipment"
import { EquipmentRepository } from "@/domain/repositories/equipment.repository"

let equipmentList: Equipment[] = [
	{
		id: "1",
		name: "Equipment 1",
		category: {
			id: "1",
			name: "Category 1",
		},
		location: null,
		status: null,
		lastMaintenance: null,
		nextMaintenance: null,
		warrantyActive: true,
	},
]

export class InMemoryEquipmentRepository implements EquipmentRepository {
	async getStatusCounts(): Promise<EquipmentStatus[]> {
		throw new Error("Method not implemented.")
	}

	getAll(): Promise<Equipment[]> {
		return new Promise(resolve => {
			setTimeout(() => {
				resolve(equipmentList)
			}, 1000)
		})
	}

	getById(id: string): Promise<Equipment | null> {
		const item = equipmentList.find(item => item.id === id)

		return new Promise(resolve => {
			setTimeout(() => {
				if (!item) {
					resolve(null)
				}
				resolve(item as Equipment)
			}, 1000)
		})
	}

	create(equipment: Equipment): Promise<Equipment> {
		return new Promise(resolve => {
			setTimeout(() => {
				equipment.id = `new-${Date.now()}`
				equipmentList.push(equipment)
				resolve(equipment)
			}, 1000)
		})
	}

	update(equipment: Equipment): Promise<Equipment | null> {
		return new Promise(resolve => {
			setTimeout(() => {
				const itemIndex = equipmentList.findIndex(
					item => item.id === equipment.id,
				)
				if (itemIndex === -1) {
					resolve(null)
				}
				equipmentList = equipmentList.map(item => {
					if (item.id === equipment.id) {
						return equipment
					}
					return item
				})
				resolve(equipment)
			}, 1000)
		})
	}

	delete(id: string): Promise<void> {
		return new Promise(resolve => {
			setTimeout(() => {
				equipmentList = equipmentList.filter(item => item.id !== id)
				resolve()
			}, 1000)
		})
	}
}
