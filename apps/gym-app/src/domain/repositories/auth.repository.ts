import {
	LoginCredentials,
	TokenPayload,
	User,
	UserSession,
} from "../entities/auth"

export interface AuthRepository {
	login(credentials: LoginCredentials): Promise<string>
	logout(token: string): Promise<void>
	getTokenData(): Promise<TokenPayload | null>
	getAllUsers(): Promise<User[]>
	createUser(user: Omit<User, "id"> & { password: string }): Promise<void>
	updateUser(user: User & { password?: string }): Promise<void>
	getUserSessions(userId: string): Promise<UserSession[]>
	removeSession(sessionId: string): Promise<void>
	deleteAccount(username: string, password: string): Promise<boolean>
	changePassword(newPassword: string): Promise<boolean>
	deleteAccountByAdmin(userId: string): Promise<boolean>
}
