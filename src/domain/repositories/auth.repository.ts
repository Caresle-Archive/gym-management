import { LoginCredentials, TokenPayload, User } from "../entities/auth"

export interface AuthRepository {
	login(credentials: LoginCredentials): Promise<string>
	logout(token: string): Promise<void>
	validateToken(token: string): Promise<TokenPayload>
	createUser(user: Omit<User, "id"> & { password: string }): Promise<void>
}
