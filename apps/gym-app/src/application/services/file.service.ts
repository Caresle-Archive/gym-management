import { FileRepository } from "@/domain/repositories/files.repository"

export class FileService {
	constructor(private fileRepository: FileRepository) {}

	async uploadClientFile(clientId: string, file: File) {
		return this.fileRepository.uploadClientFile(clientId, file)
	}
}
