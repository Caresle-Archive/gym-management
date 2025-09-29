import { Client } from "@/domain/entities/client"
import { ClientRepository } from "@/domain/repositories/client.repository"

let clients: Client[] = [
	{
		id: "1",
		name: "John Doe",
		email: "john@example.com",
		phone: "123456789",
		joinDate: new Date(),
		status: "active",
		membership: {
			id: "1",
			name: "Basic",
		},
	},
]

export class InMemoryClientRepository implements ClientRepository {
	async getAll(): Promise<Client[]> {
		return new Promise(resolve => {
			setTimeout(() => {
				resolve(clients)
			}, 1000)
		})
	}

	getById(id: string): Promise<Client | null> {
		const client = clients.find(client => client.id === id)

		return new Promise(resolve => {
			setTimeout(() => {
				if (!client) {
					resolve(null)
				}
				resolve(client as Client)
			}, 1000)
		})
	}

	create(client: Client): Promise<Client> {
		const newClient = { ...client, id: `new-${Date.now()}` }
		clients.push(newClient)

		return new Promise(resolve => {
			setTimeout(() => {
				resolve(newClient)
			}, 1000)
		})
	}

	update(client: Client): Promise<Client | null> {
		const clientIndex = clients.findIndex(c => c.id === client.id)

		if (clientIndex === -1) return Promise.resolve(null)

		clients = clients.map(c => {
			if (c.id === client.id) {
				return client
			}
			return c
		})

		return new Promise(resolve => {
			setTimeout(() => {
				resolve(client)
			}, 1000)
		})
	}

	delete(id: string): Promise<void> {
		clients = clients.filter(client => client.id !== id)

		return new Promise(resolve => {
			setTimeout(() => {
				resolve()
			}, 1000)
		})
	}
}
