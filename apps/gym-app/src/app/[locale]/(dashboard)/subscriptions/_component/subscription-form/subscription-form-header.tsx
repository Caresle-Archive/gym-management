"use client"

import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"
import { useSubscriptionsStore } from "../../_states/subscriptions.state"
import { addToast, Button } from "@heroui/react"
import Icons from "@/components/icons"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { Subscription } from "@/domain/entities/subscription"
import { queryKeys } from "@/constants/queryKeys"
import { subscriptionValidator } from "@/domain/validators/subscription.validator"
import z from "zod"
import { subscriptionConsumer } from "@/application/client/subscription.client"
import { useSocket } from "@/hooks/use-socket"
import { SOCKET_EVENTS, SocketEventType } from "@/constants/socket-events"

const Title = () => {
	const tSubscription = useTranslations(langNamespace.subscriptions)
	const { item } = useSubscriptionsStore(state => state)

	const isEdit = item?.id && item?.id?.length > 0 && !item?.id?.includes("temp")
	const title = isEdit
		? tSubscription("formTitleEdit")
		: tSubscription("formTitle")

	return (
		<h2 className="text-xl font-semibold dark:text-neutral-100">{title}</h2>
	)
}

export default function SubscriptionFormHeader() {
	const t = useTranslations()
	const { update, closeModal } = useSubscriptionsStore.getState()
	const queryClient = useQueryClient()

	const { emit: emitEventSubscription, socket } = useSocket({})

	const mut = useMutation({
		mutationFn: async (item: Subscription) => {
			if (item.id.includes("temp")) {
				return subscriptionConsumer.create(item)
			}

			return subscriptionConsumer.update(item)
		},
		onSuccess: (subscription: Subscription | null) => {
			emitEventSubscription(SOCKET_EVENTS.SUBSCRIPTIONS.REFRESH_SUBSCRIPTIONS, {
				type: SocketEventType.ADD_OR_UPDATE,
				data: subscription,
				eventName: SOCKET_EVENTS.SUBSCRIPTIONS.REFRESH_SUBSCRIPTIONS,
				dispatcherId: socket?.id,
			})
			queryClient.invalidateQueries({
				queryKey: [queryKeys.subscriptions],
			})
			closeModal()
		},
	})

	const onCloseForm = () => {
		update({ show: false })
	}

	const onSaveForm = () => {
		const body = useSubscriptionsStore.getState().item

		const validated = subscriptionValidator.safeParse(body)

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

		mut.mutate({ ...validated.data, id, membership: null })
	}

	return (
		<div className="flex items-center justify-between mb-2">
			<div className="flex items-center gap-2">
				<Button isIconOnly variant="light" onPress={onCloseForm}>
					<Icons.Actions.Close className="size-5" />
				</Button>
				<Title />
			</div>
			<Button
				color="primary"
				variant="solid"
				onPress={onSaveForm}
				isLoading={mut.isPending}
			>
				{t("save")}
			</Button>
		</div>
	)
}
