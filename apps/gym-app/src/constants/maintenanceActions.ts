export const maintenanceStatus = {
	deleted: {
		key: "DELETED",
		label: "Deleted",
	},
	maintenance: {
		key: "MAINTENANCE",
		label: "Maintenance",
	},
	scheduled: {
		key: "SCHEDULED",
		label: "Scheduled",
	},
	completed: {
		key: "COMPLETED_MAINTENANCE",
		label: "Completed Maintenance",
	},
	issue: {
		key: "REPORTED_ISSUE",
		label: "Reported Issue",
	},
	quickLog: {
		key: "QUICK_LOG",
		label: "Quick Log",
	},
	unknown: {
		key: "UNKNOWN",
		label: "Unknown",
	},
} as const

export const equipmentFilesModules = {
	maintenanceQuickLogs: `equipment:${maintenanceStatus.quickLog.key}:files`,
	maintenanceIssues: `equipment:${maintenanceStatus.issue.key}:files`,
	maintenanceCompleted: `equipment:${maintenanceStatus.completed.key}:files`,
	maintenanceScheduled: `equipment:${maintenanceStatus.scheduled.key}:files`,
} as const

export const maintenancePriorities = {
	critical: {
		key: "CRITICAL",
		label: "critical",
	},
	high: {
		key: "HIGH",
		label: "high",
	},
	medium: {
		key: "MEDIUM",
		label: "medium",
	},
	low: {
		key: "LOW",
		label: "low",
	},
} as const

export const maintenanceIssueTypes = {
	mechanical: {
		key: "MECHANICAL",
		label: "Mechanical Issue",
	},
	electrical: {
		key: "ELECTRICAL",
		label: "Electrical Issue",
	},
	safety: {
		key: "SAFETY",
		label: "Safety Concern",
	},
	other: {
		key: "OTHER",
		label: "Other Issue",
	},
} as const

export const maintenanceWorkPerformed = {
	inspection: {
		key: "INSPECTION",
		label: "Inspection",
	},
	cleaning: {
		key: "CLEANING",
		label: "Cleaning",
	},
	repair: {
		key: "REPAIR",
		label: "Repair",
	},
	replacement: {
		key: "REPLACEMENT",
		label: "Part Replacement",
	},
	adjustment: {
		key: "ADJUSTMENT",
		label: "Adjustment",
	},
	other: {
		key: "OTHER",
		label: "Other Work",
	},
} as const
