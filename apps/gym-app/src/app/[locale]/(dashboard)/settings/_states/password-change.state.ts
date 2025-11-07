import { User } from "@/domain/entities/auth"
import { create } from "zustand"

interface PasswordChangeState {
	show: boolean
	item: User | null
	update: (data: Partial<PasswordChangeState>) => void
}

export const usePasswordChangeStore = create<PasswordChangeState>(set => ({
	show: false,
	item: null,
	update: data => set({ ...data }),
}))
