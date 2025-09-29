import { Membership } from "@/domain/entities/membership"
import { MemebershipRepository } from "@/domain/repositories/membership.repository"

let membershipList: Membership[] = [
	{
		id: "1",
		name: "Basic",
	},
]

export class InMemoryMembershipRepository implements MemebershipRepository {
	getAll(): Promise<Membership[]> {
		return new Promise(resolve => {
			setTimeout(() => {
				resolve(membershipList)
			}, 1000)
		})
	}

	getById(id: string): Promise<Membership | null> {
		return new Promise(resolve => {
			setTimeout(() => {
				const item = membershipList.find(item => item.id === id)
				resolve(item ?? null)
			}, 1000)
		})
	}

	create(membership: Membership): Promise<Membership> {
		return new Promise(resolve => {
			setTimeout(() => {
				membership.id = `new-${Date.now()}`
				membershipList.push(membership)
				resolve(membership)
			}, 1000)
		})
	}

	update(membership: Membership): Promise<Membership | null> {
		return new Promise(resolve => {
			setTimeout(() => {
				const itemIndex = membershipList.findIndex(
					item => item.id === membership.id,
				)
				if (itemIndex === -1) {
					resolve(null)
				}
				membershipList = membershipList.map(item => {
					if (item.id === membership.id) {
						return membership
					}
					return item
				})
				resolve(membership)
			}, 1000)
		})
	}

	delete(id: string): Promise<void> {
		return new Promise(resolve => {
			setTimeout(() => {
				membershipList = membershipList.filter(item => item.id !== id)
				resolve()
			}, 1000)
		})
	}
}
