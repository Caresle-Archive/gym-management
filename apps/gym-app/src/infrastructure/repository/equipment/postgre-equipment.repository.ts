import { Equipment, EquipmentStatus } from "@/domain/entities/equipment"
import { EquipmentRepository } from "@/domain/repositories/equipment.repository"
import {
	EquipmentMapper,
	EquipmentStatusMapper,
} from "@/infrastructure/mappers/equipment.mapper"
import { queriesEquipment } from "@/infrastructure/queries/equipment.queries"
import { pgQuery } from "@/lib/pg"

export class PostgreEquipmentRepository implements EquipmentRepository {
	async getAll(): Promise<Equipment[]> {
		try {
			const rows: Record<string, any>[] =
				(await pgQuery(queriesEquipment.getAll))?.[0]?.equipment ?? []
			const equipments = rows.map(row => EquipmentMapper.fromRecord(row))
			return equipments
		} catch (error) {
			console.error(error)
			return []
		}
	}

	async getById(id: string): Promise<Equipment | null> {
		try {
			const row = (await pgQuery(queriesEquipment.getById, [id]))?.[0]

			if (!row) return null

			const equipment = EquipmentMapper.fromRecord(row?.equipment)
			return equipment
		} catch (error) {
			console.error(error)
			return null
		}
	}

	async getStatusCounts(): Promise<EquipmentStatus[]> {
		try {
			const rows: Record<string, any>[] =
				(await pgQuery(queriesEquipment.getStatusCounts))?.[0]?.totals ?? []

			if (!rows) return []

			const statusCounts = rows.map(row =>
				EquipmentStatusMapper.fromRecord(row),
			)
			return statusCounts
		} catch (error) {
			console.error(error)
			return []
		}
	}

	async create(equipment: Equipment): Promise<Equipment> {
		try {
			const row = (
				await pgQuery(queriesEquipment.create, [
					equipment.name,
					equipment.category?.id,
					equipment.status,
					equipment.lastMaintenance,
					equipment.nextMaintenance,
					equipment.warrantyActive,
				])
			)?.[0]

			if (!row) return equipment

			const newEquipment = EquipmentMapper.fromRecord(row)
			return newEquipment
		} catch (error) {
			console.error(error)
			return equipment
		}
	}

	async update(equipment: Equipment): Promise<Equipment | null> {
		try {
			const row = (
				await pgQuery(queriesEquipment.update, [
					equipment.name,
					equipment.category?.id,
					equipment.status,
					equipment.lastMaintenance,
					equipment.nextMaintenance,
					equipment.warrantyActive,
					equipment.id,
				])
			)?.[0]

			if (!row) return null

			const newEquipment = EquipmentMapper.fromRecord(row)
			return newEquipment
		} catch (error) {
			console.error(error)
			return null
		}
	}

	async delete(id: string): Promise<void> {
		try {
			await pgQuery(queriesEquipment.delete, [id])
		} catch (error) {
			console.error(error)
		}
	}
}
