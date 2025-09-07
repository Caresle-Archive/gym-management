interface CardValue {
	value: string
	notes: string
}

export interface TopCardDashboard {
	totalMembers: CardValue
	activeSubscriptions: CardValue
	monthlyRevenue: CardValue
	equipmentStatus: CardValue
}
