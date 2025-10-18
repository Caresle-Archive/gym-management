"use client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { Button } from "@heroui/react"
import { useTranslations } from "next-intl"
import React from "react"
import { useSubscriptionsStore } from "../_states/subscriptions.state"
import { useSubscriptionsMembershipStore } from "../_states/subscriptions-membership.state"
import { useSubscriptions } from "../_hooks/use-subscriptions"

export default function SubscriptionActions() {
	const t = useTranslations(langNamespace.subscriptions)
	const { isMembershipsEmpty } = useSubscriptions()
	const {
		openModal: openModalSubscription,
		closeModal: closeModalSubscription,
	} = useSubscriptionsStore.getState()
	const { openModal: openModalMembership, closeModal: closeModalMembership } =
		useSubscriptionsMembershipStore.getState()

	const onAddSubscription = () => {
		closeModalMembership()
		openModalSubscription()
	}

	const onAddMembership = () => {
		closeModalSubscription()
		openModalMembership()
	}

	return (
		<div className="flex items-center gap-2">
			<Button
				color="secondary"
				variant="flat"
				onPress={() => onAddMembership()}
			>
				<Icons.Actions.Add />
				{t("addMembership")}
			</Button>
			{!isMembershipsEmpty && (
				<Button
					color="primary"
					variant="flat"
					onPress={() => onAddSubscription()}
				>
					<Icons.Actions.Add />
					{t("add")}
				</Button>
			)}
		</div>
	)
}
