"use client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { useClientDeleteStore } from "@/states/client-delete.state"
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

export default function ClientDeleteModal() {
	const { update, show } = useClientDeleteStore(state => state)
	const tClient = useTranslations(langNamespace.clients)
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
					{tClient("formDelete")}
				</ModalHeader>
				<ModalBody>{tClient("formDeleteMsg")}</ModalBody>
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
