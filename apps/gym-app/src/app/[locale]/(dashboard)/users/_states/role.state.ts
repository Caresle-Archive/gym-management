import { create } from "zustand"

interface RoleState {
	show: boolean
	item: null
	update: (data: Partial<RoleState>) => void
}

export const useRoleStore = create<RoleState>(set => ({
	show: false,
	item: null,
	update: data => set({ ...data }),
}))
