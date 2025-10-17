import { FileRepository } from "@/domain/repositories/files.repository"

export class FileService {
	constructor(private fileRepository: FileRepository) {}

	async uploadClientFile(clientId: string, file: File) {
		return this.fileRepository.uploadClientFile(clientId, file)
	}

	async getFilesByClientId(clientId: string) {
		return this.fileRepository.getFilesByClientId(clientId)
	}

	async deleteClientFile(fileId: string) {
		return this.fileRepository.deleteClientFile(fileId)
	}
}
