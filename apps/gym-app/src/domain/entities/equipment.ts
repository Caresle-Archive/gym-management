export interface Equipment {
	id: string
	name: string
	category?: EquipmentCategory | null
	location?: string | null
	status?: string | null
	lastMaintenance?: Date | null
	nextMaintenance?: Date | null
	warrantyActive: boolean
}

export interface EquipmentCategory {
	id: string
	name: string
}

export interface EquipmentHistory {
	id: string
	equipmentId: string
	equipmentName: string
	status: string
	actionType: string
	changeDescription: string
	changeAt: Date | null
}
