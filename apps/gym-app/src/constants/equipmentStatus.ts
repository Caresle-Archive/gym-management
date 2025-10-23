export const equipmentStatus = {
	operational: "operational",
	underMaintenance: "under_maintenance",
	outOfService: "out_of_service",
} as const

interface EquipmentStatusItem {
	label: string
}

export const equipmentStatusItems: Record<string, EquipmentStatusItem> = {
	[equipmentStatus.operational]: {
		label: "Operational",
	},
	[equipmentStatus.underMaintenance]: {
		label: "Under Maintenance",
	},
	[equipmentStatus.outOfService]: {
		label: "Out of Service",
	},
}
