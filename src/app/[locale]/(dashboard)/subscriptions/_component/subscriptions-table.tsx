"use client"
import DataTable from "@/components/table/data-table"
import React, { useMemo } from "react"
import { useColumnsSubscriptions } from "../columns"
import { useQuery } from "@tanstack/react-query"
import { queryKeys } from "@/constants/queryKeys"
import { subscriptionConsumer } from "@/application/services/subscription.service"

export default function SubscriptionsTable() {
	const columns = useColumnsSubscriptions()
	const QSubscription = useQuery({
		queryKey: [queryKeys.subscriptions],
		queryFn: () => subscriptionConsumer.getAll(),
	})

	const data = useMemo(() => QSubscription.data ?? [], [QSubscription.data])

	return <DataTable columns={columns} data={data} />
}
