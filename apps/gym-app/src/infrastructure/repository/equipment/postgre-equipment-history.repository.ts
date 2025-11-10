import { EquipmentFile, EquipmentHistory } from "@/domain/entities/equipment"
import { EquipmentHistoryRepository } from "@/domain/repositories/equipment.repository"
import { EquipmentHistoryMapper } from "@/infrastructure/mappers/equipment.mapper"
import { queriesEquipmentHistory } from "@/infrastructure/queries/equipment-history.queries"
import { pgQuery } from "@/lib/pg"

export class PostgreEquipmentHistoryRepository
	implements EquipmentHistoryRepository
{
	async getHistoryByEquipmentName(name: string): Promise<EquipmentHistory[]> {
		try {
			const rows =
				(await pgQuery(queriesEquipmentHistory.getByName, [name])) ?? []
			const equipmentHistories = rows.map(row =>
				EquipmentHistoryMapper.fromRecord(row),
			)
			return equipmentHistories
		} catch (error) {
			console.error(error)
			return []
		}
	}

	async createHistory(history: EquipmentHistory): Promise<EquipmentHistory> {
		try {
			const row = (
				await pgQuery(queriesEquipmentHistory.create, [
					history.equipmentId,
					history.equipmentName,
					history.status,
					history.actionType,
					history.changeDescription,
					history.meta ? JSON.stringify(history.meta) : null,
				])
			)?.[0]

			if (!row) return history

			const newHistory = EquipmentHistoryMapper.fromRecord(row)
			return newHistory
		} catch (error) {
			console.error(error)
			return history
		}
	}

	async deleteHistory(id: string): Promise<void> {
		try {
			await pgQuery(queriesEquipmentHistory.delete, [id])
		} catch (error) {
			console.error(error)
		}
	}

	async uploadImage(fileData: EquipmentFile): Promise<boolean> {
		try {
			const row = (
				await pgQuery(queriesEquipmentHistory.createImageRecord, [
					fileData.equipmentId,
					fileData.fileName,
					fileData.fileUrl,
					fileData.fileType,
					fileData.appModule,
				])
			)?.[0]

			return !!row
		} catch (error) {
			console.log(error)
			return false
		}
	}
}
