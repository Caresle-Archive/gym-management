import { PostgrePermissionRepository } from "@/infrastructure/repository/permission/postgre-permission.repository"
import { PermissionService } from "../services/permission.service"

export const permissionService = new PermissionService(
	new PostgrePermissionRepository(),
)
