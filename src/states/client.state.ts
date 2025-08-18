import { create } from "zustand"

interface ClientState {
	show: boolean
	update: (data: Partial<ClientState>) => void
}

export const useClientStore = create<ClientState>(set => ({
	show: false,
	update: data => set({ ...data }),
}))
