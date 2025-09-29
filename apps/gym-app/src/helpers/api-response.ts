import { ResponseStatus } from "@/constants/response-status"

export interface ApiResponse<T> {
	data: T
	status: number
	message: string
	errors?: Record<string, string[]>
}

export function apiResponse<T>({
	data,
	status,
	message,
	errors,
}: ApiResponse<T>): Response {
	const body: ApiResponse<T> = {
		data,
		status,
		message,
		errors,
	}

	return Response.json(body, { status: body.status })
}

export function generalErrorHandler(error: any) {
	if (error instanceof SyntaxError) {
		return apiResponse({
			data: null,
			status: ResponseStatus.BAD_REQUEST,
			message: "Invalid data",
		})
	}

	return apiResponse({
		data: null,
		status: ResponseStatus.INTERNAL_SERVER_ERROR,
		message: "Server error",
	})
}
