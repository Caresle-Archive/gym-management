import { LoginCredentials, TokenPayload } from "../entities/auth"

export interface AuthRepository {
	login(credentials: LoginCredentials): Promise<string>
	logout(token: string): Promise<void>
	validateToken(token: string): Promise<TokenPayload>
}
