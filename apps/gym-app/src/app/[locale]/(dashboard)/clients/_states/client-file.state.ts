import { ClientFile } from "@/domain/entities/client"
import { create } from "zustand"

interface ClientFileState {
	show: boolean
	item: ClientFile | null
	update: (data: Partial<ClientFileState>) => void
}

export const useClientFileStore = create<ClientFileState>(set => ({
	show: false,
	item: null,
	update: data => set({ ...data }),
}))
