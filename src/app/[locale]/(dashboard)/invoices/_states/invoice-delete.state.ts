import { create } from "zustand"

interface InvoiceDeleteState {
	show: boolean
	update: (data: Partial<InvoiceDeleteState>) => void
}

export const useInvoiceDeleteStore = create<InvoiceDeleteState>(set => ({
	show: false,
	update: data => set({ ...data }),
}))
