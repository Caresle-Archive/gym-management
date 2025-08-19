import { Equipment } from "../entities/equipment"

export interface EquipmentRepository {
	getAll(): Promise<Equipment[]>
	getById(id: string): Promise<Equipment | null>
	create(equipment: Equipment): Promise<Equipment>
	update(equipment: Equipment): Promise<Equipment | null>
	delete(id: string): Promise<void>
}
