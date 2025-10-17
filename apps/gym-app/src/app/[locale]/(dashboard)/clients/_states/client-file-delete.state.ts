import { ClientFile } from "@/domain/entities/client"
import { create } from "zustand"

interface ClientFileDeleteState {
	show: boolean
	item: ClientFile | null
	update: (data: Partial<ClientFileDeleteState>) => void
}

export const useClientFileDeleteStore = create<ClientFileDeleteState>(set => ({
	show: false,
	item: null,
	update: data => set({ ...data }),
}))
