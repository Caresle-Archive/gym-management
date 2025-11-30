import { Permission, Role } from "@/domain/entities/roles"
import { create } from "zustand"

interface RoleDeleteState {
	show: boolean
	item: Role | null
	update: (data: Partial<RoleDeleteState>) => void
}

export const useRoleDeleteStore = create<RoleDeleteState>(set => ({
	show: false,
	item: {} as Role,
	update: data => set({ ...data }),
}))
