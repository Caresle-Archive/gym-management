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
import { useMembershipDeleteStore } from "../../_states/membership-delete.state"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { queryKeys } from "@/constants/queryKeys"
import { membershipConsumer } from "@/application/client/membership.client"
import { useSocket } from "@/hooks/use-socket"
import { SOCKET_EVENTS, SocketEventType } from "@/constants/socket-events"

export default function MembershipDeleteModal() {
	const { update, show, item } = useMembershipDeleteStore(state => state)
	const tSubscription = useTranslations(langNamespace.subscriptions)
	const t = useTranslations()
	const queryClient = useQueryClient()

	const { emit: emitEventMembership, socket } = useSocket({})

	const mut = useMutation({
		mutationFn: async () => item?.id && membershipConsumer.delete(item.id),
		onSuccess: () => {
			emitEventMembership(SOCKET_EVENTS.PLANS.REFRESH_PLANS, {
				type: SocketEventType.DELETE,
				data: item,
				eventName: SOCKET_EVENTS.PLANS.REFRESH_PLANS,
				dispatcherId: socket?.id,
			})
			queryClient.invalidateQueries({
				queryKey: [queryKeys.memberships],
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
					{tSubscription("formMembershipDelete")}
				</ModalHeader>
				<ModalBody>
					<p className="dark:text-neutral-300">
						{tSubscription("formMembershipDeleteMsg")}
					</p>
					<div className="bg-neutral-100 dark:bg-neutral-900 p-2 rounded-lg">
						<div className="bg-white dark:bg-neutral-800 rounded-lg p-2">
							{item?.name}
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
