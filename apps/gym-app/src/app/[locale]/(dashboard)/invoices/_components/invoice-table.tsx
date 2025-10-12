"use client"
import React from "react"
import { useColumnsInvoices } from "../columns"
import DataTable from "@/components/table/data-table"
import { useInvoice } from "../_hooks/use-invoice"

export default function InvoiceTable() {
	const columns = useColumnsInvoices()
	const { invoices } = useInvoice()

	return <DataTable columns={columns} data={invoices} />
}
