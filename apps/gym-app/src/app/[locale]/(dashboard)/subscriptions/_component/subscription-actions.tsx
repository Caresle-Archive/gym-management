"use client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { Button } from "@heroui/react"
import { useTranslations } from "next-intl"
import React from "react"
import { useSubscriptionsStore } from "../_states/subscriptions.state"
import { useSubscriptionsMembershipStore } from "../_states/subscriptions-membership.state"
import { useSubscriptions } from "../_hooks/use-subscriptions"
import { useAuth } from "@/providers/auth-provider"
import { PERMISSIONS } from "@/constants/permissions"

export default function SubscriptionActions() {
	const { permissions } = useAuth()
	const t = useTranslations(langNamespace.subscriptions)
	const { isMembershipsEmpty } = useSubscriptions()
	const {
		openModal: openModalSubscription,
		closeModal: closeModalSubscription,
	} = useSubscriptionsStore.getState()
	const { openModal: openModalMembership, closeModal: closeModalMembership } =
		useSubscriptionsMembershipStore.getState()

	const canCreatePlan = permissions.includes(PERMISSIONS.CREATE_MEMBERSHIP.name)
	const canCreateSubscription = permissions.includes(
		PERMISSIONS.CREATE_SUBSCRIPTIONS.name,
	)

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
			{canCreatePlan && (
				<Button
					color="secondary"
					variant="flat"
					onPress={() => onAddMembership()}
				>
					<Icons.Actions.Add />
					{t("addMembership")}
				</Button>
			)}
			{!isMembershipsEmpty && canCreateSubscription && (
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
