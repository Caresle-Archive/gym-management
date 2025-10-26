"use client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { useClientStore } from "@/app/[locale]/(dashboard)/clients/_states/client.state"
import { Button } from "@heroui/react"
import { useTranslations } from "next-intl"
import React from "react"
import { useAuth } from "@/providers/auth-provider"
import { PERMISSIONS } from "@/constants/permissions"

export default function ClientActions() {
	const t = useTranslations(langNamespace.clients)
	const { openModal } = useClientStore.getState()
	const { permissions } = useAuth()

	if (!permissions.includes(PERMISSIONS.CREATE_CLIENT.name)) {
		return <></>
	}

	return (
		<Button color="primary" variant="flat" onPress={() => openModal()}>
			<Icons.Actions.Add />
			{t("add")}
		</Button>
	)
}
