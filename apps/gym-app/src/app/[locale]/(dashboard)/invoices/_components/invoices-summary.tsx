"use client"
import { langNamespace } from "@/constants/langNamespace"
import { Card, CardBody, CardHeader } from "@heroui/react"
import { useTranslations } from "next-intl"
import React from "react"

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

	return (
		<div className="grid grid-cols-3 gap-2">
			<InvoiceCard
				title={t("totalPaid")}
				value="$1,200"
				className="bg-gradient-to-tr from-green-500 to-green-400 text-white"
			/>
			<InvoiceCard title={t("pending")} value="$400" />
			<InvoiceCard
				title={t("overdue")}
				value="$150"
				className="bg-gradient-to-tr from-red-500 to-red-400 text-white"
			/>
		</div>
	)
}
