import {
	StorageRepository,
	StorageResponse,
} from "@/domain/repositories/storage.repository"

export class StorageService {
	constructor(private storageRepository: StorageRepository) {}

	async uploadFile(file: File, path: string): Promise<StorageResponse | null> {
		return this.storageRepository.uploadFile(file, path)
	}

	async deleteFile(filePath: string): Promise<boolean> {
		return this.storageRepository.deleteFile(filePath)
	}

	async getFileBuffer(filePath: string): Promise<Buffer | null> {
		return this.storageRepository.getFileBuffer(filePath)
	}
}
