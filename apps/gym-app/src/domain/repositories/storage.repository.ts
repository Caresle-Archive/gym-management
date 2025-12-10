// TODO: Check adding a relative path for file storage where only the path after /files/ is returned
export interface StorageResponse {
	fileName: string
	fileType: string
	filePath: string
}

export interface StorageRepository {
	uploadFile(file: File, path: string): Promise<StorageResponse | null>
	deleteFile(filePath: string): Promise<boolean>
	getFileBuffer(filePath: string): Promise<Buffer | null>
}
