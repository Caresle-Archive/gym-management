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
