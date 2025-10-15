export interface StorageResponse {
	fileName: string
	fileType: string
	filePath: string
}

export interface StorageRepository {
	uploadFile(file: File, path: string): Promise<StorageResponse | null>
}
