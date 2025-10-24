export const PERMISSIONS = {
	// Client permissions
	READ_CLIENT: { id: 1, name: "READ_CLIENT", action_type: "get" },
	CREATE_CLIENT: { id: 2, name: "CREATE_CLIENT", action_type: "post" },
	UPDATE_CLIENT: { id: 3, name: "UPDATE_CLIENT", action_type: "put" },
	DELETE_CLIENT: { id: 4, name: "DELETE_CLIENT", action_type: "delete" },

	// Equipment permissions
	READ_EQUIPMENT: { id: 5, name: "READ_EQUIPMENT", action_type: "get" },
	CREATE_EQUIPMENT: { id: 6, name: "CREATE_EQUIPMENT", action_type: "post" },
	UPDATE_EQUIPMENT: { id: 7, name: "UPDATE_EQUIPMENT", action_type: "put" },
	DELETE_EQUIPMENT: { id: 8, name: "DELETE_EQUIPMENT", action_type: "delete" },

	// Equipment Category permissions
	READ_EQUIPMENT_CATEGORY: {
		id: 9,
		name: "READ_EQUIPMENT_CATEGORY",
		action_type: "get",
	},
	CREATE_EQUIPMENT_CATEGORY: {
		id: 10,
		name: "CREATE_EQUIPMENT_CATEGORY",
		action_type: "post",
	},
	UPDATE_EQUIPMENT_CATEGORY: {
		id: 11,
		name: "UPDATE_EQUIPMENT_CATEGORY",
		action_type: "put",
	},
	DELETE_EQUIPMENT_CATEGORY: {
		id: 12,
		name: "DELETE_EQUIPMENT_CATEGORY",
		action_type: "delete",
	},

	// Equipment Maintenance permissions
	READ_EQUIPMENT_MAINTENANCE: {
		id: 13,
		name: "READ_EQUIPMENT_MAINTENANCE",
		action_type: "get",
	},
	CREATE_EQUIPMENT_MAINTENANCE: {
		id: 14,
		name: "CREATE_EQUIPMENT_MAINTENANCE",
		action_type: "post",
	},
	UPDATE_EQUIPMENT_MAINTENANCE: {
		id: 15,
		name: "UPDATE_EQUIPMENT_MAINTENANCE",
		action_type: "put",
	},
	DELETE_EQUIPMENT_MAINTENANCE: {
		id: 16,
		name: "DELETE_EQUIPMENT_MAINTENANCE",
		action_type: "delete",
	},

	// Invoice permissions
	READ_INVOICE: { id: 17, name: "READ_INVOICE", action_type: "get" },
	CREATE_INVOICE: { id: 18, name: "CREATE_INVOICE", action_type: "post" },
	UPDATE_INVOICE: { id: 19, name: "UPDATE_INVOICE", action_type: "put" },
	DELETE_INVOICE: { id: 20, name: "DELETE_INVOICE", action_type: "delete" },

	// Membership permissions
	READ_MEMBERSHIP: { id: 21, name: "READ_MEMBERSHIP", action_type: "get" },
	CREATE_MEMBERSHIP: { id: 22, name: "CREATE_MEMBERSHIP", action_type: "post" },
	UPDATE_MEMBERSHIP: { id: 23, name: "UPDATE_MEMBERSHIP", action_type: "put" },
	DELETE_MEMBERSHIP: {
		id: 24,
		name: "DELETE_MEMBERSHIP",
		action_type: "delete",
	},

	// Settings permissions
	READ_SETTINGS: { id: 25, name: "READ_SETTINGS", action_type: "get" },
	CREATE_SETTINGS: { id: 26, name: "CREATE_SETTINGS", action_type: "post" },
	UPDATE_SETTINGS: { id: 27, name: "UPDATE_SETTINGS", action_type: "put" },
	DELETE_SETTINGS: { id: 28, name: "DELETE_SETTINGS", action_type: "delete" },

	// Subscriptions permissions
	READ_SUBSCRIPTIONS: {
		id: 29,
		name: "READ_SUBSCRIPTIONS",
		action_type: "get",
	},
	CREATE_SUBSCRIPTIONS: {
		id: 30,
		name: "CREATE_SUBSCRIPTIONS",
		action_type: "post",
	},
	UPDATE_SUBSCRIPTIONS: {
		id: 31,
		name: "UPDATE_SUBSCRIPTIONS",
		action_type: "put",
	},
	DELETE_SUBSCRIPTIONS: {
		id: 32,
		name: "DELETE_SUBSCRIPTIONS",
		action_type: "delete",
	},
} as const
