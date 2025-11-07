import { User } from "@/domain/entities/auth"
import { create } from "zustand"

interface DeleteAccountState {
	show: boolean
	item: User | null
	update: (data: Partial<DeleteAccountState>) => void
}

export const useDeleteAccountStore = create<DeleteAccountState>(set => ({
	show: false,
	item: null,
	update: data => set({ ...data }),
}))
