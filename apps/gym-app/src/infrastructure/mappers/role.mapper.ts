import { Permission, Role } from "@/domain/entities/roles"

export class RoleMapper {
	static fromRecord(record: Record<string, any>): Role {
		const permissions =
			record.permissions?.map((p: Record<string, any>) =>
				PermissionMapper.fromRecord(p),
			) || []
		return {
			id: `${record.role_id}`,
			name: record.name,
			active: Boolean(record.active),
			permissions: permissions,
		}
	}
}

export class PermissionMapper {
	static fromRecord(record: Record<string, any>): Permission {
		return {
			id: `${record.permission_id}`,
			name: record.name,
			actionType: record.action_type,
		}
	}
}
