import { create } from "zustand"

interface SubscriptionDeleteState {
	show: boolean
	update: (data: Partial<SubscriptionDeleteState>) => void
}

export const useSubscriptionsDeleteStore = create<SubscriptionDeleteState>(
	set => ({
		show: false,
		update: data => set({ ...data }),
	}),
)
