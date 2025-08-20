import { create } from "zustand"

interface SubscriptionMembershipState {
	show: boolean
	update: (data: Partial<SubscriptionMembershipState>) => void
}

export const useSubscriptionsMembershipStore =
	create<SubscriptionMembershipState>(set => ({
		show: false,
		update: data => set({ ...data }),
	}))
