import { Invoice } from "@/domain/entities/invoice"
import { create } from "zustand"

interface InvoiceDeleteState {
	show: boolean
	item: Invoice | null
	update: (data: Partial<InvoiceDeleteState>) => void
}

export const useInvoiceDeleteStore = create<InvoiceDeleteState>(set => ({
	show: false,
	item: null,
	update: data => set({ ...data }),
}))
