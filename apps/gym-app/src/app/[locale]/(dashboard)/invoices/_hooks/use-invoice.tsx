"use client"

import { invoiceConsumer } from "@/application/client/invoice.client"
import { queryKeys } from "@/constants/queryKeys"
import { Invoice } from "@/domain/entities/invoice"
import { useQuery, UseQueryResult } from "@tanstack/react-query"
import { createContext, useContext, useMemo } from "react"

interface InvoiceContextProps {
	invoices: Invoice[]
	QInvoices: UseQueryResult<Invoice[], unknown>
}

const InvoiceContext = createContext<InvoiceContextProps>({
	invoices: [],
	QInvoices: {} as UseQueryResult<Invoice[], unknown>,
})

export const useInvoice = () => useContext(InvoiceContext)

export function InvoiceProvider({ children }: { children: React.ReactNode }) {
	const QInvoices = useQuery({
		queryKey: [queryKeys.invoices],
		queryFn: () => invoiceConsumer.getAll(),
	})

	const invoices = useMemo(() => QInvoices.data ?? [], [QInvoices])

	const value: InvoiceContextProps = {
		invoices,
		QInvoices,
	}

	return <InvoiceContext value={value}>{children}</InvoiceContext>
}
