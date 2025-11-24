import { Role } from "@/domain/entities/roles"
import { RolesRepository } from "@/domain/repositories/roles.repository"

export class RolesService {
	constructor(private rolesRepository: RolesRepository) {}

	async getAllRoles() {
		return this.rolesRepository.getAllRoles()
	}

	async getRoleById(id: string) {
		return this.rolesRepository.getRoleById(id)
	}

	async createRole(role: Role) {
		return this.rolesRepository.createRole(role)
	}

	async updateRole(role: Role) {
		return this.rolesRepository.updateRole(role)
	}

	async deleteRole(roleId: string) {
		return this.rolesRepository.deleteRole(roleId)
	}
}
