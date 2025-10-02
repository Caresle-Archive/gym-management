"use client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { useClientStore } from "@/app/[locale]/(dashboard)/clients/_states/client.state"
import { Button } from "@heroui/react"
import { useTranslations } from "next-intl"
import React from "react"

export default function ClientActions() {
	const t = useTranslations(langNamespace.clients)
	const { openModal } = useClientStore.getState()

	return (
		<Button color="primary" variant="flat" onPress={() => openModal()}>
			<Icons.Actions.Add />
			{t("add")}
		</Button>
	)
}
