import { ClientFile } from "../entities/client"

export interface FileRepository {
	uploadClientFile(clientId: string, file: File): Promise<ClientFile | null>
	getFilesByClientId(clientId: string): Promise<ClientFile[]>
	deleteClientFile(fileId: string): Promise<boolean>
}
