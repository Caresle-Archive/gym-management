"use client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { Button } from "@heroui/react"
import { useTranslations } from "next-intl"
import React from "react"
import { useSubscriptionsStore } from "../_states/subscriptions.state"
import { useSubscriptionsMembershipStore } from "../_states/subscriptions-membership.state"

export default function SubscriptionActions() {
	const t = useTranslations(langNamespace.subscriptions)
	const { update } = useSubscriptionsStore.getState()
	const { update: udpateMembership } =
		useSubscriptionsMembershipStore.getState()

	return (
		<div className="flex items-center gap-2">
			<Button
				color="secondary"
				variant="flat"
				onPress={() => udpateMembership({ show: true })}
			>
				<Icons.Actions.Add />
				{t("addMembership")}
			</Button>
			<Button
				color="primary"
				variant="flat"
				onPress={() => update({ show: true })}
			>
				<Icons.Actions.Add />
				{t("add")}
			</Button>
		</div>
	)
}
