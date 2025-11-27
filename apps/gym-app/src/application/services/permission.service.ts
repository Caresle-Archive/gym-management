import { PermissionRepository } from "@/domain/repositories/permission.repository"

export class PermissionService {
	constructor(private permissionRepository: PermissionRepository) {}

	async getAll() {
		return this.permissionRepository.getAll()
	}
}
