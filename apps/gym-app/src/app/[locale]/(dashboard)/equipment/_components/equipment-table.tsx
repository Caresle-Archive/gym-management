"use client"
import React, { useMemo } from "react"
import { useColumnsEquipment } from "../columns"
import DataTable from "@/components/table/data-table"
import { useEquipment } from "../_hooks/use-equipment"

export default function EquipmentTable() {
	const { equipment } = useEquipment()

	const columns = useColumnsEquipment()

	return <DataTable columns={columns} data={equipment} />
}
