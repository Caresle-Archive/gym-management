import { Permission } from "../entities/roles"

export interface PermissionRepository {
	getAll(): Promise<Permission[]>
}
