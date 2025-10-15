import {
	StorageRepository,
	StorageResponse,
} from "@/domain/repositories/storage.repository"

export class LocalStorageRepository implements StorageRepository {
	async uploadFile(file: File, path: string): Promise<StorageResponse | null> {
		try {
			return {} as StorageResponse
		} catch (error) {
			console.error("Error uploading file to local storage:", error)
			return null
		}
	}
}
