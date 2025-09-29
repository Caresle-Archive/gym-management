import { Client } from "@/domain/entities/client"
import { ClientRepository } from "@/domain/repositories/client.repository"
import { ClientMapper } from "@/infrastructure/mappers/client.mapper"
import { queriesClients } from "@/infrastructure/queries/client.queries"
import { pgQuery } from "@/lib/pg"

export class PostgreClientRepository implements ClientRepository {
	async getAll(): Promise<Client[]> {
		try {
			const rows = (await pgQuery(queriesClients.getAll)) ?? []
			const clients = rows.map(row => ClientMapper.fromRecord(row))
			return clients
		} catch (error) {
			console.error(error)
			return []
		}
	}

	async getById(id: string): Promise<Client | null> {
		try {
			const row = (await pgQuery(queriesClients.getById, [id]))?.[0]

			if (!row) return null

			const client = ClientMapper.fromRecord(row)
			return client
		} catch (error) {
			console.error(error)
			return null
		}
	}

	async create(client: Client): Promise<Client> {
		try {
			const row = (
				await pgQuery(queriesClients.create, [
					client.name,
					client.email,
					client.phone,
					client.joinDate,
					client.status,
				])
			)?.[0]

			if (!row) return client

			const newClient = ClientMapper.fromRecord(row)
			return newClient
		} catch (error) {
			console.error(error)
			return client
		}
	}

	async update(client: Client): Promise<Client | null> {
		try {
			const row = (
				await pgQuery(queriesClients.update, [
					client.name,
					client.email,
					client.phone,
					client.joinDate,
					client.status,
					client.id,
				])
			)?.[0]

			if (!row) return null

			const newClient = ClientMapper.fromRecord(row)
			return newClient
		} catch (error) {
			console.error(error)
			return null
		}
	}

	async delete(id: string): Promise<void> {
		try {
			await pgQuery(queriesClients.delete, [id])
		} catch (error) {
			console.error(error)
			return
		}
	}
}
