import { Permission } from "@/domain/entities/roles"
import { PermissionRepository } from "@/domain/repositories/permission.repository"
import { PermissionMapper } from "@/infrastructure/mappers/role.mapper"
import { queriesPermission } from "@/infrastructure/queries/permission.queries"
import { pgQuery } from "@/lib/pg"

export class PostgrePermissionRepository implements PermissionRepository {
	async getAll(): Promise<Permission[]> {
		try {
			const rows = await pgQuery(queriesPermission.getAll)
			if (!rows) return []

			return rows.map(row => PermissionMapper.fromRecord(row))
		} catch (error) {
			console.error("Error fetching permissions:", error)
			return []
		}
	}
}
