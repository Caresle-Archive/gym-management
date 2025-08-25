import { Client } from "@/domain/entities/client"

export class ClientMapper {
	static fromJson(json: Record<string, any>): Client {
		const client: Client = {
			id: json.id,
			name: json.name,
			email: json.email,
			phone: json.phone,
			joinDate: json.joinDate,
			status: json.status,
			membership: json.membership,
		}

		return client
	}

	static fromRecord(record: Record<string, any>): Client {
		const joinDate = new Date(record.join_date)

		const client: Client = {
			id: `${record.client_id}`,
			name: record.name,
			email: record.email,
			phone: record.phone,
			joinDate,
			status: record.status,
		}

		return client
	}
}
