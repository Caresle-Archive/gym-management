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
import { subscriptionConsumer } from "@/application/services/subscription.service"
import { queryKeys } from "@/constants/queryKeys"

export default function SubscriptionDeleteModal() {
	const { update, show, item } = useSubscriptionsDeleteStore(state => state)
	const tSubscription = useTranslations(langNamespace.subscriptions)
	const t = useTranslations()
	const queryClient = useQueryClient()

	const mut = useMutation({
		mutationFn: async () => item?.id && subscriptionConsumer.delete(item.id),
		onSuccess: () => {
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
			<ModalContent>
				<ModalHeader className="text-red-500 flex items-center gap-2">
					<Icons.Misc.Users />
					{tSubscription("formDelete")}
				</ModalHeader>
				<ModalBody>
					<p>{tSubscription("formDeleteMsg")}</p>
					<div className="bg-slate-100 p-2 rounded-lg">
						<div className="bg-white rounded-lg p-2">{item?.clientId}</div>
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
