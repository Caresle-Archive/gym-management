import { LoginCredentials, TokenPayload, User } from "@/domain/entities/auth"
import { AuthRepository } from "@/domain/repositories/auth.repository"

export class AuthService {
	constructor(private authRepository: AuthRepository) {}

	async createUser(
		user: Omit<User, "id"> & { password: string },
	): Promise<void> {
		return this.authRepository.createUser(user)
	}

	async login(credentials: LoginCredentials): Promise<string> {
		return this.authRepository.login(credentials)
	}

	async logout(token: string): Promise<void> {
		return this.authRepository.logout(token)
	}

	async validateToken(token: string): Promise<TokenPayload> {
		return this.authRepository.validateToken(token)
	}
}
