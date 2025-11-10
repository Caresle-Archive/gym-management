import { User } from "@/domain/entities/auth"
import { create } from "zustand"

interface ViewLoginSessionState {
	show: boolean
	item: User | null
	update: (data: Partial<ViewLoginSessionState>) => void
}

export const useLoginSessionStore = create<ViewLoginSessionState>(set => ({
	show: false,
	item: null,
	update: data => set({ ...data }),
}))
