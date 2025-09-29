"use client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { Button } from "@heroui/react"
import { useTranslations } from "next-intl"
import React from "react"
import { useInvoiceStore } from "../_states/invoice.state"

export default function InvoicesActions() {
	const t = useTranslations(langNamespace.invoices)
	const { update } = useInvoiceStore.getState()

	return (
		<Button
			color="primary"
			variant="flat"
			onPress={() => update({ show: true })}
		>
			<Icons.Actions.Add />
			{t("add")}
		</Button>
	)
}
