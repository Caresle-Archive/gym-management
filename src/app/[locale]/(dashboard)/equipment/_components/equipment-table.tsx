"use client"
import React, { useMemo } from "react"
import { useColumnsEquipment } from "../columns"
import DataTable from "@/components/table/data-table"
import { useQuery } from "@tanstack/react-query"
import { queryKeys } from "@/constants/queryKeys"
import { equipmentConsumer } from "@/application/services/equipment.service"

export default function EquipmentTable() {
	const QEquipment = useQuery({
		queryKey: [queryKeys.equipment],
		queryFn: () => equipmentConsumer.getAll(),
	})

	const columns = useColumnsEquipment()

	const data = useMemo(() => QEquipment.data ?? [], [QEquipment.data])

	return <DataTable columns={columns} data={data} />
}
