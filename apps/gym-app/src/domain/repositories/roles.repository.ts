import { Role } from "../entities/roles"

export interface RolesRepository {
	getAllRoles(): Promise<Role[]>
	getRoleById(id: string): Promise<Role | null>
	createRole(role: Role): Promise<void>
	updateRole(role: Role): Promise<void>
	deleteRole(roleId: string): Promise<void>
}
