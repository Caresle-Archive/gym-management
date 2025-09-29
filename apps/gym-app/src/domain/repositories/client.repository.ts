import { Client } from "../entities/client"

export interface ClientRepository {
	getAll(): Promise<Client[]>
	getById(id: string): Promise<Client | null>
	create(client: Client): Promise<Client>
	update(client: Client): Promise<Client | null>
	delete(id: string): Promise<void>
}
