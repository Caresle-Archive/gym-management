"use client"
import React from "react"
import { useColumnsInvoices } from "../columns"
import DataTable from "@/components/table/data-table"

export default function InvoiceTable() {
	const columns = useColumnsInvoices()

	return (
		<DataTable
			columns={columns}
			data={[{ client: "John Doe" }, { client: "Jane Doe" }]}
		/>
	)
}
