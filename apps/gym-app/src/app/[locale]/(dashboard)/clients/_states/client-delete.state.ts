import { Client } from "@/domain/entities/client"
import { create } from "zustand"

interface ClientDeleteState {
	show: boolean
	item: Client | null
	update: (data: Partial<ClientDeleteState>) => void
}

export const useClientDeleteStore = create<ClientDeleteState>(set => ({
	show: false,
	item: null,
	update: data => set({ ...data }),
}))
