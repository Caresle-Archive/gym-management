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

export type EquipmentHistorySchedule = {
	type: string
	startDate: Date
	notes?: string
}

export type EquipmentHistoryQuickLog = {
	type: string
	workPerformed: string
	timeSpent: number
	notes?: string
	nextMaintenanceDue?: Date | null
}

export type EquipmentHistoryReportIssue = {
	type: string
	priority: string
	issueType: string
	description?: string
}

export type EquipmentHistoryMeta =
	| EquipmentHistorySchedule
	| EquipmentHistoryQuickLog
	| EquipmentHistoryReportIssue

export interface EquipmentHistory {
	id: string
	equipmentId: string
	equipmentName: string
	status: string
	actionType: string
	changeDescription: string
	changeAt: Date | null
	meta: EquipmentHistoryMeta | null
}

export interface EquipmentStatus {
	status: string
	total: number
}

export interface EquipmentFile {
	id: string
	equipmentId: string
	fileName: string
	fileUrl: string
	fileType: string
	appModule: string
	file?: File | null
	uploadedAt: Date
}
