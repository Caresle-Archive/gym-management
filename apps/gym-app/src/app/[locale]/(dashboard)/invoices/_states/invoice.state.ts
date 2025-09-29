import { create } from "zustand"

interface InvoiceState {
	show: boolean
	update: (data: Partial<InvoiceState>) => void
}

export const useInvoiceStore = create<InvoiceState>(set => ({
	show: false,
	update: data => set({ ...data }),
}))
