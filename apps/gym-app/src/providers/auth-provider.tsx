"use client"
import { TokenPayload } from "@/domain/entities/auth"
import { createContext, useContext } from "react"

interface AuthContextProps {
	userdata: TokenPayload
	permissions: string[]
}

export const AuthContext = createContext<AuthContextProps>({
	userdata: {
		exp: 0,
		iat: 0,
		id: "",
		username: "",
		role: "",
		permissions: null,
	},
	permissions: [],
})

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({
	children,
	initialUser,
}: {
	children: React.ReactNode
	initialUser: TokenPayload
}) => {
	const permissions = initialUser.permissions || []

	const value: AuthContextProps = {
		userdata: initialUser,
		permissions,
	}

	return <AuthContext value={value}>{children}</AuthContext>
}
