import { ClientFile } from "@/domain/entities/client"

export class FileMapper {
	static fromRecordToClient(record: Record<string, any>): ClientFile {
		return {
			id: record.client_file_id,
			clientId: record.client_id,
			name: record.name,
			filePath: record.file_path,
			fileType: record.file_type,
			uploadDate: new Date(record.upload_date),
		}
	}
}
