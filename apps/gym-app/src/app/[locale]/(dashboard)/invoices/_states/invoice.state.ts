import { Invoice } from "@/domain/entities/invoice"
import { create } from "zustand"

interface InvoiceState {
	show: boolean
	item: Invoice | null
	setItem: (data: Partial<Invoice> | null) => void
	update: (data: Partial<InvoiceState>) => void
}

export const useInvoiceStore = create<InvoiceState>(set => ({
	show: false,
	item: null,
	setItem: data =>
		set(state => ({
			item: data ? ({ ...state.item, ...data } as Invoice) : null,
		})),
	update: data => set({ ...data }),
}))
