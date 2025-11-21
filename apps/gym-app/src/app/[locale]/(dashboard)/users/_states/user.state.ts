import { User } from "@/domain/entities/auth"
import { Client } from "@/domain/entities/client"
import { create } from "zustand"

interface UserState {
	show: boolean
	item: User | null
	update: (data: Partial<UserState>) => void
}

export const useUserStore = create<UserState>(set => ({
	show: false,
	item: null,
	update: data => set({ ...data }),
}))
