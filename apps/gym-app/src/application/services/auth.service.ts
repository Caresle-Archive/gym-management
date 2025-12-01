import {
	LoginCredentials,
	TokenPayload,
	User,
	UserSession,
} from "@/domain/entities/auth"
import { AuthRepository } from "@/domain/repositories/auth.repository"

export class AuthService {
	constructor(private authRepository: AuthRepository) {}

	async getAllUsers(): Promise<User[]> {
		return this.authRepository.getAllUsers()
	}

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

	async getTokenData(): Promise<TokenPayload | null> {
		return this.authRepository.getTokenData()
	}

	async getUserSessions(userId: string): Promise<UserSession[]> {
		return this.authRepository.getUserSessions(userId)
	}

	async removeSession(sessionId: string): Promise<void> {
		return this.authRepository.removeSession(sessionId)
	}

	async deleteAccount(username: string, password: string): Promise<boolean> {
		return this.authRepository.deleteAccount(username, password)
	}

	async changePassword(newPassword: string): Promise<boolean> {
		return this.authRepository.changePassword(newPassword)
	}

	async updateUser(user: User & { password?: string }): Promise<void> {
		return this.authRepository.updateUser(user)
	}

	async deleteAccountByAdmin(userId: string): Promise<boolean> {
		return this.authRepository.deleteAccountByAdmin(userId)
	}
}
