"use client"
import React from "react"
import { useColumnsEquipment } from "../columns"
import DataTable from "@/components/table/data-table"

export default function EquipmentTable() {
	const columns = useColumnsEquipment()
	return (
		<DataTable
			columns={columns}
			data={[{ client: "John Doe" }, { client: "Jane Doe" }]}
		/>
	)
}
