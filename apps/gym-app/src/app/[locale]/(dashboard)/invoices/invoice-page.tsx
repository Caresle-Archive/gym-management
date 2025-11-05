"use client"
import GeneralDashboardLayout from "@/components/layout/general-dashboard-layout"
import GeneralHeaderSection from "@/components/shared/general-header-section"
import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"
import InvoicesActions from "./_components/invoices-actions"
import { useInvoiceStore } from "./_states/invoice.state"
import { AnimatePresence } from "framer-motion"
import InvoiceForm from "./_components/invoice-form"
import InvoicesSummary from "./_components/invoices-summary"
import InvoiceTable from "./_components/invoice-table"
import InvoiceDeleteModal from "./_components/_modal/invoice-delete-modal"
import GeneralContentWrapper from "@/components/shared/general-content-wrapper"
import { InvoiceProvider } from "./_hooks/use-invoice"
import InvoiceShareModal from "./_components/_modal/invoice-share-modal"
import { useQueryClient } from "@tanstack/react-query"
import { useSocket } from "@/hooks/use-socket"
import {
	SOCKET_EVENTS,
	SocketEventData,
	SocketEventType,
} from "@/constants/socket-events"
import { Invoice } from "@/domain/entities/invoice"
import { queryKeys } from "@/constants/queryKeys"

export default function InvoicePage() {
	const t = useTranslations(langNamespace.invoices)
	const { show } = useInvoiceStore(state => state)

	const queryClient = useQueryClient()

	useSocket({
		[SOCKET_EVENTS.INVOICES.REFRESH_INVOICES]: (
			data: SocketEventData<Invoice | null>,
		) => {
			if (!data) return

			const newInvoice = data.data
			if (!newInvoice) return

			const previousData = queryClient.getQueryData<Invoice[]>([
				queryKeys.invoices,
			])

			if (!previousData) return

			if (data.type === SocketEventType.ADD_OR_UPDATE) {
				queryClient.setQueryData(
					[queryKeys.invoices],
					[...previousData, newInvoice],
				)
			}

			if (data.type === SocketEventType.DELETE) {
				const filtered = previousData.filter(c => c.id !== newInvoice.id)
				queryClient.setQueryData([queryKeys.invoices], filtered)
			}
		},
	})

	return (
		<InvoiceProvider>
			<div className="flex h-full">
				<InvoiceDeleteModal />
				<InvoiceShareModal />

				<GeneralDashboardLayout>
					<GeneralHeaderSection
						title={t("title")}
						description={t("description")}
						actions={<InvoicesActions />}
					/>
					<InvoicesSummary />
					<GeneralContentWrapper>
						<InvoiceTable />
					</GeneralContentWrapper>
				</GeneralDashboardLayout>
				<AnimatePresence>{show && <InvoiceForm />}</AnimatePresence>
			</div>
		</InvoiceProvider>
	)
}
