import {
	StorageRepository,
	StorageResponse,
} from "@/domain/repositories/storage.repository"
import path from "node:path"
import fs from "node:fs"

const UPLOAD_FOLDER = path.join(process.env.FOLDER_DATA || "", "files")

export class LocalStorageRepository implements StorageRepository {
	constructor() {
		if (!fs.existsSync(UPLOAD_FOLDER)) {
			fs.mkdirSync(UPLOAD_FOLDER, { recursive: true })
		}
	}

	async uploadFile(
		file: File,
		pathFile: string,
	): Promise<StorageResponse | null> {
		try {
			const fileBuffer = await file.arrayBuffer()
			const fileName = `${Date.now()}-${file.name}`
			const filePath = path.join(UPLOAD_FOLDER, pathFile)
			const filePathFull = path.join(filePath, fileName)

			if (!fs.existsSync(filePath)) {
				fs.mkdirSync(filePath, { recursive: true })
			}

			fs.writeFileSync(filePathFull, Buffer.from(fileBuffer))

			return {
				fileName,
				filePath: filePathFull,
				fileType: file.type,
			}
		} catch (error) {
			console.error("Error uploading file to local storage:", error)
			return null
		}
	}

	async deleteFile(filePath: string): Promise<boolean> {
		try {
			if (fs.existsSync(filePath)) {
				fs.unlinkSync(filePath)
				return true
			}
			return false
		} catch (error) {
			console.error("Error deleting file from local storage:", error)
			return false
		}
	}

	async getFileBuffer(filePath: string): Promise<Buffer | null> {
		try {
			const fileBuffer = fs.readFileSync(filePath)
			return fileBuffer
		} catch (error) {
			console.error("Error getting file buffer from local storage:", error)
			return null
		}
	}
}
