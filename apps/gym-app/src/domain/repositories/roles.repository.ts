import { Role } from "../entities/roles"

export interface RolesRepository {
	getAllRoles(): Promise<Role[]>
	getRoleById(id: string): Promise<Role | null>
	createRole(role: Role): Promise<Role>
	updateRole(role: Role): Promise<Role>
	deleteRole(roleId: string): Promise<void>
}
