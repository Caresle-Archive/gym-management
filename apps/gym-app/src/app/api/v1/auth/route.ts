import { generalErrorHandler } from "@/helpers/api-response"
import { NextRequest } from "next/server"

export async function POST(req: NextRequest) {
	try {
		const json = await req.json()
	} catch (error) {
		console.error(error)
		return generalErrorHandler(error)
	}
}
