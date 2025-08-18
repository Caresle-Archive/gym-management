"use client"
import DataTable from "@/components/table/data-table"
import React from "react"
import { useColumnsClient } from "../columns"

export default function ClientTable() {
	const columns = useColumnsClient()

	return (
		<DataTable
			columns={columns}
			data={[
				{ name: "John Doe", lastName: "Test" },
				{ name: "Jane Doe", lastName: "Test" },
			]}
		/>
	)
}
