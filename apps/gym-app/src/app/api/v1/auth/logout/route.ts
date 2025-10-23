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
					"Set-Cookie": `auth_token=; HttpOnly; Path=/; Max-Age=0`,
				},
			},
		)
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}
