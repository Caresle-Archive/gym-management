import { LoginCredentials, TokenPayload, User } from "@/domain/entities/auth"
import { AuthRepository } from "@/domain/repositories/auth.repository"
import { AuthMapper } from "@/infrastructure/mappers/auth.mapper"
import { queriesAuth } from "@/infrastructure/queries/auth.queries"
import { encrypt } from "@/lib/encrypt"
import { pgQuery } from "@/lib/pg"

export class PostgreAuthRepository implements AuthRepository {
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
			// TODO: implement conversion of password to hash and compare with db value
			const rows = (await pgQuery(queriesAuth.login, [])) ?? []
			const user = AuthMapper.fromRecord(rows?.[0] ?? {})

			// TODO: generate token here

			return ""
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

	validateToken(token: string): Promise<TokenPayload> {
		throw new Error("Method not implemented.")
	}
}
