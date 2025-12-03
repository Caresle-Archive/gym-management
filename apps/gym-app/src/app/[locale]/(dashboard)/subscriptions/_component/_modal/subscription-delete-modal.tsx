"use client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import {
	Button,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
} from "@heroui/react"
import { useTranslations } from "next-intl"
import React from "react"
import { useSubscriptionsDeleteStore } from "../../_states/subscriptions-delete.state"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { queryKeys } from "@/constants/queryKeys"
import { subscriptionConsumer } from "@/application/client/subscription.client"
import { useSocket } from "@/hooks/use-socket"
import { SOCKET_EVENTS, SocketEventType } from "@/constants/socket-events"

export default function SubscriptionDeleteModal() {
	const { update, show, item } = useSubscriptionsDeleteStore(state => state)
	const tSubscription = useTranslations(langNamespace.subscriptions)
	const t = useTranslations()
	const queryClient = useQueryClient()

	const { emit: emitEventSubscription, socket } = useSocket({})

	const mut = useMutation({
		mutationFn: async () => item?.id && subscriptionConsumer.delete(item.id),
		onSuccess: () => {
			emitEventSubscription(SOCKET_EVENTS.SUBSCRIPTIONS.REFRESH_SUBSCRIPTIONS, {
				type: SocketEventType.DELETE,
				data: item,
				eventName: SOCKET_EVENTS.SUBSCRIPTIONS.REFRESH_SUBSCRIPTIONS,
				dispatcherId: socket?.id,
			})
			queryClient.invalidateQueries({
				queryKey: [queryKeys.subscriptions],
			})

			update({ show: false, item: null })
		},
	})

	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			size="xl"
		>
			<ModalContent className="dark:bg-neutral-800">
				<ModalHeader className="text-red-500 dark:text-red-400 flex items-center gap-2">
					<Icons.Misc.Users />
					{tSubscription("formDelete")}
				</ModalHeader>
				<ModalBody>
					<p className="dark:text-neutral-300">
						{tSubscription("formDeleteMsg")}
					</p>
					<div className="bg-neutral-100 dark:bg-neutral-900 p-2 rounded-lg">
						<div className="bg-white dark:bg-neutral-800 rounded-lg p-2">
							{item?.clientId}
						</div>
					</div>
				</ModalBody>
				<ModalFooter>
					<Button variant="ghost" onPress={() => update({ show: false })}>
						{t("cancel")}
					</Button>
					<Button color="danger" onPress={() => mut.mutate()}>
						{t("delete")}
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	)
}
