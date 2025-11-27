import { ApiPermissionRepository } from "@/infrastructure/repository/permission/api-permission.repository"
import { PermissionService } from "../services/permission.service"

export const permissionConsumer = new PermissionService(
	new ApiPermissionRepository(),
)
