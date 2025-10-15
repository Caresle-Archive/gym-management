import { Membership } from "@/domain/entities/membership"
import { MemebershipRepository } from "@/domain/repositories/membership.repository"
import { MembershipMapper } from "@/infrastructure/mappers/membership.mapper"
import { queriesMemberships } from "@/infrastructure/queries/membership.queries"
import { pgQuery } from "@/lib/pg"

export class PostgreMembershipRepository implements MemebershipRepository {
	async getAll(): Promise<Membership[]> {
		try {
			const rows = (await pgQuery(queriesMemberships.getAll)) ?? []
			const memberships = rows.map(row => MembershipMapper.fromRecord(row))
			return memberships
		} catch (error) {
			console.error(error)
			return []
		}
	}

	async getById(id: string): Promise<Membership | null> {
		try {
			const row = (await pgQuery(queriesMemberships.getById, [id]))?.[0]

			if (!row) return null

			const membership = MembershipMapper.fromRecord(row)
			return membership
		} catch (error) {
			console.error(error)
			return null
		}
	}

	async create(membership: Membership): Promise<Membership> {
		try {
			const description = membership.description || []

			const row = (
				await pgQuery(queriesMemberships.create, [
					membership.name,
					membership.price,
					membership.currency,
					JSON.stringify(description),
				])
			)?.[0]

			if (!row) return membership

			const newMembership = MembershipMapper.fromRecord(row)
			return newMembership
		} catch (error) {
			console.error(error)
			return membership
		}
	}

	async update(membership: Membership): Promise<Membership | null> {
		try {
			const row = (
				await pgQuery(queriesMemberships.update, [
					membership.name,
					membership.price,
					membership.currency,
					JSON.stringify(membership.description || []),
					membership.id,
				])
			)?.[0]

			if (!row) return null

			const newMembership = MembershipMapper.fromRecord(row)
			return newMembership
		} catch (error) {
			console.error(error)
			return null
		}
	}

	async delete(id: string): Promise<void> {
		try {
			await pgQuery(queriesMemberships.delete, [id])
		} catch (error) {
			console.error(error)
			return
		}
	}
}
