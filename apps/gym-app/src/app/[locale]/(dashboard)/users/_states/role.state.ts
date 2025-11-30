import { Permission, Role } from "@/domain/entities/roles"
import { create } from "zustand"

interface RoleState {
	show: boolean
	item: Role | null
	permissionsMap: Map<string, Permission | null>
	updatePermissionMap: (map: Map<string, Permission | null>) => void
	update: (data: Partial<RoleState>) => void
}

export const useRoleStore = create<RoleState>(set => ({
	show: false,
	item: {} as Role,
	update: data => set({ ...data }),
	permissionsMap: new Map(),
	updatePermissionMap: map => set({ permissionsMap: map }),
}))
