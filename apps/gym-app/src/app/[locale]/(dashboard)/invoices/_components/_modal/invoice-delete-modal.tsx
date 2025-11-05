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
import { useInvoiceDeleteStore } from "../../_states/invoice-delete.state"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { invoiceConsumer } from "@/application/client/invoice.client"
import { useSocket } from "@/hooks/use-socket"
import { SOCKET_EVENTS, SocketEventType } from "@/constants/socket-events"
import { queryKeys } from "@/constants/queryKeys"

export default function InvoiceDeleteModal() {
	const { update, show, item } = useInvoiceDeleteStore(state => state)
	const tInvoices = useTranslations(langNamespace.invoices)
	const t = useTranslations()
	const queryClient = useQueryClient()

	const { emit: emitEventInvoice, socket } = useSocket({})

	const mut = useMutation({
		mutationFn: () => invoiceConsumer.delete(item?.id ?? ""),
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: [queryKeys.invoices],
			})
			update({ show: false })
			emitEventInvoice(SOCKET_EVENTS.INVOICES.REFRESH_INVOICES, {
				data: item,
				eventName: SOCKET_EVENTS.INVOICES.REFRESH_INVOICES,
				type: SocketEventType.DELETE,
				dispatcherId: socket?.id,
			})
		},
	})

	const onDeletePress = () => {
		mut.mutate()
	}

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
					<Button color="danger" onPress={onDeletePress}>
						{t("delete")}
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	)
}
