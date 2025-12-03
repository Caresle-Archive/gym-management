import { motion } from "framer-motion"
import { appAnimations } from "@/constants/animations"
import { addToast, Button } from "@heroui/react"
import Icons from "@/components/icons"
import { useTranslations } from "next-intl"
import { langNamespace } from "@/constants/langNamespace"
import { useInvoiceStore } from "../_states/invoice.state"
import InvoiceFormContent from "./invoice-form/invoice-form-content"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { invoiceConsumer } from "@/application/client/invoice.client"
import { Invoice } from "@/domain/entities/invoice"
import { queryKeys } from "@/constants/queryKeys"
import { useSocket } from "@/hooks/use-socket"
import { SOCKET_EVENTS, SocketEventType } from "@/constants/socket-events"

const FormHeader = () => {
	const t = useTranslations()
	const tInvoice = useTranslations(langNamespace.invoices)
	const { update } = useInvoiceStore.getState()
	const queryClient = useQueryClient()
	const { emit: emitEventInvoice, socket } = useSocket({})

	const mut = useMutation({
		mutationFn: (invoice: Invoice) => invoiceConsumer.create(invoice),
		onSuccess: invoice => {
			queryClient.invalidateQueries({
				queryKey: [queryKeys.invoiceSummary],
			})
			queryClient.invalidateQueries({
				queryKey: [queryKeys.invoices],
			})
			update({ show: false })

			emitEventInvoice(SOCKET_EVENTS.INVOICES.REFRESH_INVOICES, {
				data: invoice,
				eventName: SOCKET_EVENTS.INVOICES.REFRESH_INVOICES,
				type: SocketEventType.ADD_OR_UPDATE,
				dispatcherId: socket?.id,
			})
		},
	})

	const onCloseForm = () => {
		update({ show: false })
	}

	const onSaveForm = () => {
		const item = useInvoiceStore.getState().item
		if (!item) {
			addToast({
				color: "danger",
				title: t("validationError"),
			})
			return
		}

		mut.mutate(item)
		// update({ show: false })
	}

	return (
		<div className="flex items-center justify-between mb-2">
			<div className="flex items-center gap-2">
				<Button isIconOnly variant="light" onPress={onCloseForm}>
					<Icons.Actions.Close className="size-5" />
				</Button>
				<h2 className="text-xl font-semibold dark:text-neutral-100">
					{tInvoice("formTitle")}
				</h2>
			</div>
			<Button color="primary" variant="solid" onPress={onSaveForm}>
				{t("save")}
			</Button>
		</div>
	)
}

export default function InvoiceForm() {
	return (
		<motion.div
			className="w-1/2 p-4 border-l border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900"
			variants={appAnimations.general}
			initial="hidden"
			animate="visible"
			exit="exit"
		>
			<FormHeader />
			<InvoiceFormContent />
		</motion.div>
	)
}
