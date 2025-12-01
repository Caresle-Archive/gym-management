import { User, UserSession } from "@/domain/entities/auth"

export class AuthMapper {
	static fromJson(json: Record<string, any>): User {
		const user: User = {
			id: json.id,
			username: json.username,
			email: json.email,
			role: json.role,
			createdAt: new Date(json.createdAt),
			updatedAt: new Date(json.updatedAt),
		}

		return user
	}

	static fromRecord(record: Record<string, any>): User {
		return {
			id: `${record.user_id}`,
			username: record.username,
			email: record.email ?? "",
			role: record.role,
			createdAt: record.created_at ? new Date(record.created_at) : null,
			updatedAt: record.updated_at ? new Date(record.updated_at) : null,
		}
	}

	static fromRecordToUserSession(record: Record<string, any>): UserSession {
		return {
			id: `${record.user_session_id}`,
			username: record.username,
			userId: `${record.user_id}`,
			sessionType: record.session_type,
			userAgent: record.user_agent,
		}
	}
}
