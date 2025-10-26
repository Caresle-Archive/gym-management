"use client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { Button } from "@heroui/react"
import { useTranslations } from "next-intl"
import React from "react"
import { useInvoiceStore } from "../_states/invoice.state"
import { useAuth } from "@/providers/auth-provider"
import { PERMISSIONS } from "@/constants/permissions"

export default function InvoicesActions() {
	const t = useTranslations(langNamespace.invoices)
	const { update } = useInvoiceStore.getState()
	const { permissions } = useAuth()

	const canCreateInvoice = permissions.includes(PERMISSIONS.CREATE_INVOICE.name)

	if (!canCreateInvoice) {
		return <></>
	}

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
