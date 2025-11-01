import { Invoice } from "@/domain/entities/invoice"
import { create } from "zustand"

interface InvoiceShareState {
	show: boolean
	item: Invoice | null
	setItem: (data: Partial<Invoice> | null) => void
	update: (data: Partial<InvoiceShareState>) => void
}

export const useInvoiceShareStore = create<InvoiceShareState>(set => ({
	show: false,
	item: null,
	setItem: data =>
		set(state => ({
			item: data ? ({ ...state.item, ...data } as Invoice) : null,
		})),
	update: data => set({ ...data }),
}))
