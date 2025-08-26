import { Client } from "@/domain/entities/client"
import { create } from "zustand"

type State = {
	show: boolean
	item: Client | null
}

type Actions = {
	update: (data: Partial<ClientShowState>) => void
	openModal: (item?: Client) => void
	closeModal: () => void
	setItem: (item: Partial<Client>) => void
}

type ClientShowState = State & Actions

const initialState: State = {
	show: false,
	item: null,
}

export const useClientShowStore = create<ClientShowState>(set => ({
	...initialState,
	update: data => set({ ...data }),
	openModal: item => set({ show: true, item: item || initialState.item }),
	closeModal: () => set({ show: false, item: null }),
	setItem: item =>
		set(state => ({
			item: { ...(state.item || {}), ...item } as Client,
		})),
}))
