import { Client } from "@/domain/entities/client"
import { create } from "zustand"

type State = {
	show: boolean
	item: Client | null
	errors: Partial<Record<keyof Omit<Client, "id">, string[]>>
}

type Actions = {
	update: (data: Partial<ClientState>) => void
	openModal: (item?: Client) => void
	closeModal: () => void
	setItem: (item: Partial<Client>) => void
}

type ClientState = State & Actions

const initialState: State = {
	show: false,
	item: null,
	errors: {},
}

export const useClientStore = create<ClientState>(set => ({
	...initialState,
	update: data => set({ ...data }),
	openModal: item =>
		set({ show: true, item: item || initialState.item, errors: {} }),
	closeModal: () => set({ show: false, errors: {}, item: null }),
	setItem: item =>
		set(state => ({
			item: { ...(state.item || {}), ...item } as Client,
		})),
}))
