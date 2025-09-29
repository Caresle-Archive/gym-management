import { Membership } from "@/domain/entities/membership"
import { MemebershipRepository } from "@/domain/repositories/membership.repository"

export class MembershipService {
	constructor(private membershipRepository: MemebershipRepository) {}

	async getAll() {
		return this.membershipRepository.getAll()
	}

	async getById(id: string) {
		return this.membershipRepository.getById(id)
	}

	async create(membership: Membership) {
		return this.membershipRepository.create(membership)
	}

	async update(membership: Membership) {
		return this.membershipRepository.update(membership)
	}

	async delete(id: string) {
		return this.membershipRepository.delete(id)
	}
}
