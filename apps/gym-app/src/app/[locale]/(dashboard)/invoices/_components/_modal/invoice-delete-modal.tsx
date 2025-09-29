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
import { useInvoiceDeleteStore } from "../../_states/invoice-delete.state"

export default function InvoiceDeleteModal() {
	const { update, show } = useInvoiceDeleteStore(state => state)
	const tInvoices = useTranslations(langNamespace.invoices)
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
					{tInvoices("formDelete")}
				</ModalHeader>
				<ModalBody>{tInvoices("formDeleteMsg")}</ModalBody>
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
