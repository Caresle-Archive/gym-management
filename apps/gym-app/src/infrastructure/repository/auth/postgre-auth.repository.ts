import {
	LoginCredentials,
	TokenPayload,
	User,
	UserSession,
} from "@/domain/entities/auth"
import { AuthRepository } from "@/domain/repositories/auth.repository"
import { getToken } from "@/helpers/get-token"
import { AuthMapper } from "@/infrastructure/mappers/auth.mapper"
import { queriesAuth } from "@/infrastructure/queries/auth.queries"
import { compare, encrypt } from "@/lib/encrypt"
import { signToken } from "@/lib/jwt"
import { pgQuery } from "@/lib/pg"

export class PostgreAuthRepository implements AuthRepository {
	async getAllUsers(): Promise<User[]> {
		try {
			const rows = await pgQuery(queriesAuth.getAllUsers)

			if (!rows) return []

			const users: User[] = rows.map((record: Record<string, any>) =>
				AuthMapper.fromRecord(record),
			)

			return users
		} catch (error) {
			console.error(error)
			return []
		}
	}

	async createUser(
		user: Omit<User, "id"> & { password: string },
	): Promise<void> {
		try {
			const hashPassword = encrypt(user.password)
			const userCreated = (
				await pgQuery(queriesAuth.createUser, [
					user.username,
					hashPassword,
					user.role,
				])
			)?.[0]

			const userReturned = AuthMapper.fromRecord(userCreated ?? {})
		} catch (error) {
			console.error(error)
		}
	}

	async login(credentials: LoginCredentials): Promise<string> {
		try {
			const rows =
				(await pgQuery(queriesAuth.login, [credentials.username])) ?? []
			const user = AuthMapper.fromRecord(rows?.[0] ?? {})

			if (!compare(credentials.password, rows?.[0]?.password ?? "")) return ""

			const rowPermissions =
				(await pgQuery(queriesAuth.permissionList, [user.id]))?.[0]
					?.permissions ?? []

			let permissions: string[] = []

			if (rowPermissions?.length > 0) {
				permissions = rowPermissions?.map(
					(p: Record<string, string>) => p && p.name,
				)
			}

			const token = await signToken({
				id: user.id,
				username: user.username,
				role: user.role,
				permissions,
			})

			return token
		} catch (error) {
			console.error(error)
			return ""
		}
	}

	async logout(token: string): Promise<void> {
		try {
		} catch (error) {
			console.error(error)
		}
	}

	async getTokenData(): Promise<TokenPayload | null> {
		try {
			const token = await getToken()
			if (!token) throw new Error("Invalid token")

			return token
		} catch (error) {
			console.error(error)
			return null
		}
	}

	async getUserSessions(userId: string): Promise<UserSession[]> {
		try {
			const rows = await pgQuery(queriesAuth.getUserSessions, [userId])

			if (!rows) return []

			const sessions: UserSession[] = rows.map((record: Record<string, any>) =>
				AuthMapper.fromRecordToUserSession(record),
			)

			return sessions
		} catch (error) {
			console.error(error)
			return []
		}
	}

	async removeSession(sessionId: string): Promise<void> {
		try {
			await pgQuery(queriesAuth.removeSession, [sessionId])
		} catch (error) {
			console.error(error)
		}
	}

	async deleteAccount(username: string, password: string): Promise<boolean> {
		try {
			const rows = (await pgQuery(queriesAuth.login, [username])) ?? []
			const user = AuthMapper.fromRecord(rows?.[0] ?? {})

			if (!compare(password, rows?.[0]?.password ?? "")) return false

			await pgQuery(queriesAuth.deleteAccount, [user.id])

			return true
		} catch (error) {
			console.error(error)
			return false
		}
	}

	async changePassword(newPassword: string): Promise<boolean> {
		try {
			const tokenData = await this.getTokenData()
			if (!tokenData) return false

			const hashPassword = encrypt(newPassword)

			await pgQuery(queriesAuth.changePassword, [hashPassword, tokenData.id])

			return true
		} catch (error) {
			console.error(error)
			return false
		}
	}

	async updateUser(user: User & { password?: string }): Promise<void> {
		try {
			const hashPassword = user.password ? encrypt(user.password) : null

			await pgQuery(queriesAuth.updateUser, [
				user.username,
				hashPassword,
				user.role,
				user.id,
			])
		} catch (error) {
			console.error(error)
		}
	}

	async deleteAccountByAdmin(userId: string): Promise<boolean> {
		try {
			await pgQuery(queriesAuth.deleteAccount, [userId])
			return true
		} catch (error) {
			console.error(error)
			return false
		}
	}
}
