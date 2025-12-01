import { User } from "@/domain/entities/auth"
import { create } from "zustand"

interface UserDeleteState {
	show: boolean
	item: User | null
	update: (data: Partial<UserDeleteState>) => void
}

export const useUserDeleteStore = create<UserDeleteState>(set => ({
	show: false,
	item: null,
	update: data => set({ ...data }),
}))
