export interface Equipment {
	id: string
	name: string
	category?: string | null
	location?: string | null
	status?: string | null
	lastMaintenance?: Date | null
	nextMaintenance?: Date | null
	warrantyActive: boolean
}
