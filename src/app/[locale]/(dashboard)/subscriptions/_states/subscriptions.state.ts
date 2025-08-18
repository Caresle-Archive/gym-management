import { create } from "zustand"

interface SubscriptionState {
	show: boolean
	update: (data: Partial<SubscriptionState>) => void
}

export const useSubscriptionsStore = create<SubscriptionState>(set => ({
	show: false,
	update: data => set({ ...data }),
}))
