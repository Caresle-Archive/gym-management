import { authService } from "@/application/serve/auth.server"
import { ResponseStatus } from "@/constants/response-status"
import { apiResponse, generalErrorHandler } from "@/helpers/api-response"
import { NextRequest } from "next/server"

export async function POST(req: NextRequest) {
	try {
		const json = await req.json()

		const token = await authService.login({
			username: json.username,
			password: json.password,
		})

		if (!token) {
			return apiResponse({
				status: ResponseStatus.BAD_REQUEST,
				message: "Invalid credentials",
				data: null,
			})
		}

		return apiResponse({
			status: ResponseStatus.OK,
			message: "Login successful",
			data: { token },
		})
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}
