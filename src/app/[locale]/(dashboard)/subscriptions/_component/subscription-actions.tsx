"use client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { Button } from "@heroui/react"
import { useTranslations } from "next-intl"
import React from "react"

export default function SubscriptionActions() {
	const t = useTranslations(langNamespace.subscriptions)

	return (
		<Button color="primary" variant="flat">
			<Icons.Actions.Add />
			{t("add")}
		</Button>
	)
}
