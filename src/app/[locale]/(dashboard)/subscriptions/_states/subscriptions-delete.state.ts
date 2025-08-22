import { Subscription } from "@/domain/entities/subscription"
import { create } from "zustand"

interface SubscriptionDeleteState {
	show: boolean
	item: Subscription | null
	update: (data: Partial<SubscriptionDeleteState>) => void
}

export const useSubscriptionsDeleteStore = create<SubscriptionDeleteState>(
	set => ({
		show: false,
		item: null,
		update: data => set({ ...data }),
	}),
)
