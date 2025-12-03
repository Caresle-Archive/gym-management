"use client"
import { invoiceConsumer } from "@/application/client/invoice.client"
import { langNamespace } from "@/constants/langNamespace"
import { queryKeys } from "@/constants/queryKeys"
import { Card, CardBody, CardHeader } from "@heroui/react"
import { useQuery } from "@tanstack/react-query"
import { useTranslations } from "next-intl"
import { useMemo } from "react"

const InvoiceCard = ({
	title,
	value,
	className,
}: {
	title: string
	value: string
	className?: string
}) => {
	return (
		<Card className={className}>
			<CardHeader>
				<h3 className="font-semibold">{title}</h3>
			</CardHeader>
			<CardBody>
				<h2 className="font-bold text-2xl">{value}</h2>
			</CardBody>
		</Card>
	)
}

export default function InvoicesSummary() {
	const t = useTranslations(langNamespace.invoices)
	const QSummary = useQuery({
		queryKey: [queryKeys.invoiceSummary, { month: 0, year: 0 }],
		queryFn: () => invoiceConsumer.getMonthlyInvoiceSummary(0, 0),
	})

	const summary = useMemo(() => QSummary.data, [QSummary])

	return (
		<div className="grid grid-cols-3 gap-2">
			<InvoiceCard
				title={t("totalPaid")}
				value={`$ ${summary?.totalPaid ?? "0"}`}
				className="bg-gradient-to-tr from-green-500 to-green-400 text-white dark:from-green-600 dark:to-green-500"
			/>
			<InvoiceCard
				title={t("pending")}
				value={`$ ${summary?.totalPending ?? "0"}`}
				className="dark:bg-neutral-800"
			/>
			<InvoiceCard
				title={t("overdue")}
				value={`$ ${summary?.totalOverdue ?? "0"}`}
				className="bg-gradient-to-tr from-red-500 to-red-400 text-white dark:from-red-600 dark:to-red-500"
			/>
		</div>
	)
}
