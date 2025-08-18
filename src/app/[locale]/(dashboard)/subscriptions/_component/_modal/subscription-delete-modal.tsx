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

export default function SubscriptionDeleteModal() {
	const { update, show } = useSubscriptionsDeleteStore(state => state)
	const tSubscription = useTranslations(langNamespace.subscriptions)
	const t = useTranslations()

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
				<ModalBody>{tSubscription("formDeleteMsg")}</ModalBody>
				<ModalFooter>
					<Button variant="ghost" onPress={() => update({ show: false })}>
						{t("cancel")}
					</Button>
					<Button color="danger">{t("delete")}</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	)
}
