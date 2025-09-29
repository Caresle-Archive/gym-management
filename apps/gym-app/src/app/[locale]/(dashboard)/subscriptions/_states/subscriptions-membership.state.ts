import { Membership } from "@/domain/entities/membership"
import { create } from "zustand"

type State = {
	show: boolean
	item: Membership | null
	errors: Partial<Record<keyof Omit<Membership, "id">, string[]>>
}

type Actions = {
	update: (data: Partial<State>) => void
	openModal: (item?: Membership) => void
	closeModal: () => void
}

type SubscriptionMembershipState = State & Actions

const initialState: State = {
	show: false,
	item: null,
	errors: {},
}

export const useSubscriptionsMembershipStore =
	create<SubscriptionMembershipState>(set => ({
		...initialState,
		update: data => set({ ...data }),
		openModal: item =>
			set({ show: true, item: item || initialState.item, errors: {} }),
		closeModal: () => set({ show: false, errors: {}, item: null }),
	}))
