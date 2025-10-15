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
			const json = await storageService.uploadFile(
				file,
				`clients/${clientId}/${file.name}`,
			)

			if (!json) return null

			const row = (
				await pgQuery(queriesFiles.createClientFile, [
					clientId,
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
}
