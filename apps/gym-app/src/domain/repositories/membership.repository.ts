import { Membership } from "../entities/membership"

export interface MemebershipRepository {
	getAll(): Promise<Membership[]>
	getById(id: string): Promise<Membership | null>
	create(membership: Membership): Promise<Membership>
	update(membership: Membership): Promise<Membership | null>
	delete(id: string): Promise<void>
}
