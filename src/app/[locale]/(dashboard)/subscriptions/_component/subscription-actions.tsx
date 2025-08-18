"use client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { Button } from "@heroui/react"
import { useTranslations } from "next-intl"
import React from "react"
import { useSubscriptionsStore } from "../_states/subscriptions.state"

export default function SubscriptionActions() {
	const t = useTranslations(langNamespace.subscriptions)
	const { update } = useSubscriptionsStore.getState()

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
