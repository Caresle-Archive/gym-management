import { create } from "zustand"

interface ClientDeleteState {
	show: boolean
	update: (data: Partial<ClientDeleteState>) => void
}

export const useClientDeleteStore = create<ClientDeleteState>(set => ({
	show: false,
	update: data => set({ ...data }),
}))
