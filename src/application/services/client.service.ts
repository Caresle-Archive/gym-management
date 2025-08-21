import { Client } from "@/domain/entities/client"
import { ClientRepository } from "@/domain/repositories/client.repository"
import { ApiClientRepository } from "@/infrastructure/repository/client/api-client.repository"
import { InMemoryClientRepository } from "@/infrastructure/repository/client/in-memory-client.repository"

class ClientService {
	constructor(private clientRepository: ClientRepository) {}

	async getAll() {
		return this.clientRepository.getAll()
	}

	async getById(id: string) {
		return this.clientRepository.getById(id)
	}

	async create(client: Client) {
		return this.clientRepository.create(client)
	}

	async update(client: Client) {
		return this.clientRepository.update(client)
	}

	async delete(id: string) {
		return this.clientRepository.delete(id)
	}
}

export const clientService = new ClientService(new InMemoryClientRepository())
export const clientConsumer = new ClientService(new ApiClientRepository())
