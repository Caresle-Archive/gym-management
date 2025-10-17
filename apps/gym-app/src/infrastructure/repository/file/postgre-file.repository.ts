import { storageService } from "@/application/serve/storage.server"
import { ClientFile } from "@/domain/entities/client"
import { FileRepository } from "@/domain/repositories/files.repository"
import { FileMapper } from "@/infrastructure/mappers/file.mapper"
import { queriesFiles } from "@/infrastructure/queries/file.queries"
import { pgQuery } from "@/lib/pg"

export class PostgreFileRepository implements FileRepository {
	async uploadClientFile(
		clientId: string,
		file: File,
	): Promise<ClientFile | null> {
		try {
			const json = await storageService.uploadFile(file, `clients/${clientId}/`)

			if (!json) return null

			const row = (
				await pgQuery(queriesFiles.createClientFile, [
					+clientId,
					json.fileName,
					json.filePath,
					json.fileType,
				])
			)?.[0]

			if (!row) return null

			const clientFile = FileMapper.fromRecordToClient(row)
			return clientFile
		} catch (error) {
			console.error("Error uploading client file:", error)
			return null
		}
	}

	async getFilesByClientId(clientId: string): Promise<ClientFile[]> {
		try {
			const rows = await pgQuery(queriesFiles.getFilesByClientId, [clientId])
			if (!rows) return []

			const clientFiles = rows.map(FileMapper.fromRecordToClient)
			return clientFiles
		} catch (error) {
			console.error("Error getting client files:", error)
			return []
		}
	}

	async deleteClientFile(fileId: string): Promise<boolean> {
		try {
			const row = (await pgQuery(queriesFiles.getFileById, [fileId]))?.[0]
			if (!row) return false

			const clientFile = FileMapper.fromRecordToClient(row)

			const deleted = await storageService.deleteFile(clientFile.filePath)

			if (!deleted) return false

			await pgQuery(queriesFiles.deleteClientFile, [fileId])

			return true
		} catch (error) {
			console.error("Error deleting client file:", error)
			return false
		}
	}
}
