export interface LoginCredentials {
	username: string
	password: string
}

export interface TokenPayload {
	id: string
	username: string
	role: string
	permissions?: string[] | null
	exp: number
	iat: number
}

export interface TokenPayloadParams extends Omit<TokenPayload, "exp" | "iat"> {}

export interface User {
	id: string
	username: string
	email: string
	role: string
	createdAt: Date | null
	updatedAt: Date | null
}

export interface UserSession {
	id: string
	userId: string
	username: string
	sessionType: string
	userAgent: string
}
