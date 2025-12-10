import { ResponseStatus } from "@/constants/response-status"
import {
	Invoice,
	InvoiceMediaMethod,
	InvoiceMonthSummary,
} from "@/domain/entities/invoice"
import { InvoiceRepository } from "@/domain/repositories/invoice.repository"
import { ApiResponse } from "@/helpers/api-response"
import { axiosInstance } from "@/lib/axios"

const url = "/v1/invoice"

export class ApiInvoiceRepository implements InvoiceRepository {
	async getAll(): Promise<Invoice[]> {
		try {
			const response = await axiosInstance.get(url)

			const apiResponse: ApiResponse<Invoice[]> = response.data
			if (apiResponse.status !== ResponseStatus.OK) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return []
			}

			return apiResponse.data
		} catch (error) {
			console.error(error)
			return []
		}
	}

	async getById(id: string): Promise<Invoice | null> {
		try {
			const response = await axiosInstance.get(`${url}/${id}`)

			const apiResponse: ApiResponse<Invoice> = response.data
			if (apiResponse.status !== ResponseStatus.OK) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return null
			}

			return apiResponse.data
		} catch (error) {
			console.error(error)
			return null
		}
	}

	async getMonthlyInvoiceSummary(
		month: number,
		year: number,
	): Promise<InvoiceMonthSummary> {
		try {
			const response = await axiosInstance.get(`${url}/summary`, {
				params: { month, year },
			})

			const apiResponse: ApiResponse<InvoiceMonthSummary> = response.data

			if (apiResponse.status !== ResponseStatus.OK) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return {
					month,
					year,
					totalOverdue: 0,
					totalPending: 0,
					totalPaid: 0,
				}
			}

			return apiResponse.data
		} catch (error) {
			console.error(error)
			return {
				month,
				year,
				totalOverdue: 0,
				totalPending: 0,
				totalPaid: 0,
			}
		}
	}

	async create(invoice: Invoice): Promise<Invoice> {
		try {
			const response = await axiosInstance.post(url, invoice)

			const apiResponse: ApiResponse<Invoice> = response.data
			if (
				apiResponse.status !== ResponseStatus.OK &&
				apiResponse.status !== ResponseStatus.CREATED
			) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return invoice
			}

			return apiResponse.data
		} catch (error) {
			console.error(error)
			return invoice
		}
	}

	async update(invoice: Invoice): Promise<Invoice> {
		try {
			const response = await axiosInstance.put(`${url}/${invoice.id}`, invoice)

			const apiResponse: ApiResponse<Invoice> = response.data

			if (apiResponse.status !== ResponseStatus.OK) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return invoice
			}

			return apiResponse.data
		} catch (error) {
			console.error(error)
			return invoice
		}
	}

	async delete(id: string): Promise<void> {
		try {
			const response = await axiosInstance.delete(`${url}/${id}`)

			const apiResponse: ApiResponse<null> = response.data

			if (apiResponse.status !== ResponseStatus.OK) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return
			}
		} catch (error) {
			console.error(error)
		}
	}

	async sendInvoice(id: string, media: InvoiceMediaMethod): Promise<void> {
		try {
			const response = await axiosInstance.post(`${url}/${id}/share`, {
				media,
			})

			const apiResponse: ApiResponse<null> = response.data

			if (apiResponse.status !== ResponseStatus.OK) {
				console.error(apiResponse.message)
				console.error(apiResponse.errors)
				return
			}
		} catch (error) {
			console.error(error)
		}
	}

	async downloadInvoice(id: string): Promise<Blob> {
		try {
			const response = await axiosInstance.get(`${url}/${id}/download`, {
				responseType: "blob",
			})

			return response.data as Blob
		} catch (error) {
			console.error(error)
			return new Blob()
		}
	}
}
