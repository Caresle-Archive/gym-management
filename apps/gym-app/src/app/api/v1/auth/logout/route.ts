import { COOKIES_KEYS } from "@/constants/cookiesKeys"
import { ResponseStatus } from "@/constants/response-status"
import { generalErrorHandler } from "@/helpers/api-response"
import { NextRequest } from "next/server"

export async function POST(req: NextRequest) {
	try {
		return Response.json(
			{
				message: "Logged out successfully",
				data: null,
				status: ResponseStatus.OK,
			},
			{
				headers: {
					"Set-Cookie": `${COOKIES_KEYS.AUTH_TOKEN}=; HttpOnly; Path=/; Max-Age=0`,
				},
			},
		)
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}
