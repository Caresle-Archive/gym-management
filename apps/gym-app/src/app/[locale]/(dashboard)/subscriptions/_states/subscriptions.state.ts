import { Subscription } from "@/domain/entities/subscription"
import { create } from "zustand"

type State = {
	show: boolean
	item: Subscription | null
	errors: Partial<Record<keyof Omit<Subscription, "id">, string[]>>
}

type Actions = {
	update: (data: Partial<SubscriptionState>) => void
	openModal: (item?: Subscription) => void
	closeModal: () => void
}

type SubscriptionState = State & Actions

const initialState: State = {
	show: false,
	item: null,
	errors: {},
}

export const useSubscriptionsStore = create<SubscriptionState>(set => ({
	...initialState,
	update: data => set({ ...data }),
	openModal: item =>
		set({ show: true, item: item || initialState.item, errors: {} }),
	closeModal: () => set({ show: false, errors: {}, item: null }),
}))
