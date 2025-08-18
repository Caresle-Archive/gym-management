"use client"
import DataTable from "@/components/table/data-table"
import React from "react"
import { useColumnsSubscriptions } from "../columns"

export default function SubscriptionsTable() {
	const columns = useColumnsSubscriptions()
	return (
		<DataTable
			columns={columns}
			data={[{ client: "John Doe" }, { client: "Jane Doe" }]}
		/>
	)
}
