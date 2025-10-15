import { Membership } from "./membership"

export interface Client {
	id: string
	name: string
	email?: string | null
	phone?: string | null
	joinDate?: Date | null
	status?: string | null
	// membership?: Membership | null
}
