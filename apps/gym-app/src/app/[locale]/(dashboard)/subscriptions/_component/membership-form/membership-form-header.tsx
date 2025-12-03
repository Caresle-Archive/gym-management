"use client"
import React from "react"
import { useSubscriptionsMembershipStore } from "../../_states/subscriptions-membership.state"
import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"
import Icons from "@/components/icons"
import { addToast, Button } from "@heroui/react"
import { membershipValidator } from "@/domain/validators/membership.validator"
import z from "zod"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { Membership } from "@/domain/entities/membership"
import { queryKeys } from "@/constants/queryKeys"
import { membershipConsumer } from "@/application/client/membership.client"
import { usePlanForm } from "../../_hooks/use-plan-form"
import { useSocket } from "@/hooks/use-socket"
import { SOCKET_EVENTS, SocketEventType } from "@/constants/socket-events"

const Title = () => {
	const tSubscription = useTranslations(langNamespace.subscriptions)
	const { item } = useSubscriptionsMembershipStore(state => state)

	const isEdit = item?.id && item?.id?.length > 0 && !item?.id?.includes("temp")
	const title = isEdit
		? tSubscription("formTitleMembershipEdit")
		: tSubscription("formTitleMembership")

	return (
		<h2 className="text-xl font-semibold dark:text-neutral-100">{title}</h2>
	)
}

export default function MembershipFormHeader() {
	const t = useTranslations()
	const { update, closeModal } = useSubscriptionsMembershipStore.getState()
	const { currencyHandler } = usePlanForm()
	const queryClient = useQueryClient()

	const { emit: emitEventPlan, socket } = useSocket({})

	const mut = useMutation({
		mutationFn: async (item: Membership) => {
			if (item.id?.includes("temp")) {
				return membershipConsumer.create(item)
			}
			return membershipConsumer.update(item)
		},
		onSuccess: (plan: Membership | null) => {
			emitEventPlan(SOCKET_EVENTS.PLANS.REFRESH_PLANS, {
				type: SocketEventType.ADD_OR_UPDATE,
				data: plan,
				eventName: SOCKET_EVENTS.PLANS.REFRESH_PLANS,
				dispatcherId: socket?.id,
			})
			queryClient.invalidateQueries({
				queryKey: [queryKeys.memberships],
			})
			closeModal()
		},
	})

	const onCloseForm = () => {
		closeModal()
	}

	const onSaveForm = () => {
		const body = useSubscriptionsMembershipStore.getState().item

		const validated = membershipValidator.safeParse({
			...body,
			currency: currencyHandler.currency,
		})

		if (!validated.success) {
			const errors = z.flattenError(validated.error).fieldErrors
			update({ errors })
			addToast({
				title: t("validationError"),
				color: "danger",
				timeout: 900,
			})
			return
		}

		const id = body?.id ?? `temp-${Date.now()}`

		mut.mutate({ ...validated.data, id })
	}

	return (
		<div className="flex items-center justify-between mb-2">
			<div className="flex items-center gap-2">
				<Button isIconOnly variant="light" onPress={onCloseForm}>
					<Icons.Actions.Close className="size-5" />
				</Button>
				<Title />
			</div>
			<Button color="primary" variant="solid" onPress={onSaveForm}>
				{t("save")}
			</Button>
		</div>
	)
}
