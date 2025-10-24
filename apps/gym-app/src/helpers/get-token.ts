import { COOKIES_KEYS } from "@/constants/cookiesKeys"
import { TokenPayload } from "@/domain/entities/auth"
import { verifyToken } from "@/lib/jwt"
import { cookies } from "next/headers"
import { NextRequest } from "next/server"

/**
 * Helper function to get the token in the `hasAccess` function and every other api
 * endpoint that needs to get the `TokenPayload` of the user.
 */
export const getToken = async (
	req: NextRequest,
): Promise<TokenPayload | null> => {
	try {
		const cookieStore = await cookies()
		const token = cookieStore.get(COOKIES_KEYS.AUTH_TOKEN)?.value

		if (!token) return null
		const tokenPayload = await verifyToken(token)

		return tokenPayload
	} catch (error) {
		console.error(error)
		return null
	}
}
