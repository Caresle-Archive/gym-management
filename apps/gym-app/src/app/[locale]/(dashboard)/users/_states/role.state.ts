import { Role } from "@/domain/entities/roles"
import { create } from "zustand"

interface RoleState {
	show: boolean
	item: Role | null
	update: (data: Partial<RoleState>) => void
}

export const useRoleStore = create<RoleState>(set => ({
	show: false,
	item: {} as Role,
	update: data => set({ ...data }),
}))
