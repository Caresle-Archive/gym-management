import { Role } from "@/domain/entities/roles"
import { RolesRepository } from "@/domain/repositories/roles.repository"
import { RoleMapper } from "@/infrastructure/mappers/role.mapper"
import { queriesRoles } from "@/infrastructure/queries/roles.queries"
import { pgQuery } from "@/lib/pg"

export class PostgreRoleRepository implements RolesRepository {
	async getAllRoles(): Promise<Role[]> {
		try {
			const rows = await pgQuery(queriesRoles.getAllRoles)

			if (!rows) return []

			return rows.map(RoleMapper.fromRecord)
		} catch (error) {
			console.error(error)
			return []
		}
	}

	async getRoleById(id: string): Promise<Role | null> {
		try {
			const row = (await pgQuery(queriesRoles.getRoleById, [id]))?.[0]
			if (!row) return null

			return RoleMapper.fromRecord(row)
		} catch (error) {
			console.error(error)
			return null
		}
	}

	async createRole(role: Role): Promise<Role> {
		try {
			const permissions = role.permissions?.map(p => p.id) ?? []
			const row = (
				await pgQuery(queriesRoles.createRole, [role.name, permissions])
			)?.[0]
			if (!row) return role

			return RoleMapper.fromRecord(row)
		} catch (error) {
			console.error(error)
			return role
		}
	}

	async updateRole(role: Role): Promise<Role> {
		try {
			const permissions = role.permissions?.map(p => p.id) ?? []
			const row = (
				await pgQuery(queriesRoles.updateRole, [
					role.id,
					role.name,
					permissions,
				])
			)?.[0]
			if (!row) return role

			return RoleMapper.fromRecord(row)
		} catch (error) {
			console.error(error)
			return role
		}
	}

	async deleteRole(roleId: string): Promise<void> {
		try {
			await pgQuery(queriesRoles.deleteRole, [roleId])
		} catch (error) {
			console.error(error)
		}
	}
}
