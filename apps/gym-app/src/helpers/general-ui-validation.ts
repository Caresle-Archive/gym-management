import { TokenPayload } from "@/domain/entities/auth"
import { redirect } from "next/navigation"

export const generalUiValidation = (
	token: TokenPayload | null,
	permission: string,
) => {
	if (!token) {
		console.log("No token payload, redirecting to login")
		redirect("/login")
	}

	if (!token.permissions?.includes(permission)) {
		redirect("/dashboard")
	}
}
