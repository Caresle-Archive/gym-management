"use client"
import DataTable from "@/components/table/data-table"
import React, { useMemo } from "react"
import { useColumnsClient } from "../columns"
import { useQuery } from "@tanstack/react-query"
import { queryKeys } from "@/constants/queryKeys"
import { clientConsumer } from "@/application/services/client.service"

export default function ClientTable() {
	const columns = useColumnsClient()
	const QClients = useQuery({
		queryKey: [queryKeys.clients],
		queryFn: () => clientConsumer.getAll(),
	})

	const data = useMemo(() => QClients.data ?? [], [QClients.data])

	return <DataTable columns={columns} data={data} />
}
