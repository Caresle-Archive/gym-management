import { Membership } from "./membership"

export interface Client {
	id: string
	name: string
	email?: string | null
	phone?: string | null
	joinDate?: Date | null
	status?: string | null
}

export interface ClientFile {
	id: string
	clientId: string
	name: string
	filePath: string
	fileType: string
	uploadDate: Date
}
