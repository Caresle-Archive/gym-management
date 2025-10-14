"use client"
import GeneralDashboardLayout from "@/components/layout/general-dashboard-layout"
import GeneralHeaderSection from "@/components/shared/general-header-section"
import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"
import React from "react"
import InvoicesActions from "./_components/invoices-actions"
import { useInvoiceStore } from "./_states/invoice.state"
import { AnimatePresence } from "framer-motion"
import InvoiceForm from "./_components/invoice-form"
import InvoicesSummary from "./_components/invoices-summary"
import InvoiceTable from "./_components/invoice-table"
import NoDataFound from "@/components/shared/no-data-found"
import InvoiceDeleteModal from "./_components/_modal/invoice-delete-modal"
import GeneralContentWrapper from "@/components/shared/general-content-wrapper"
import { InvoiceProvider } from "./_hooks/use-invoice"

export default function InvoicePage() {
	const t = useTranslations(langNamespace.invoices)
	const { show } = useInvoiceStore(state => state)

	return (
		<InvoiceProvider>
			<div className="flex h-full">
				<InvoiceDeleteModal />

				<GeneralDashboardLayout>
					<GeneralHeaderSection
						title={t("title")}
						description={t("description")}
						actions={<InvoicesActions />}
					/>
					<InvoicesSummary />
					<GeneralContentWrapper>
						{/* <NoDataFound msg={t("noData")} /> */}
						<InvoiceTable />
					</GeneralContentWrapper>
				</GeneralDashboardLayout>
				<AnimatePresence>{show && <InvoiceForm />}</AnimatePresence>
			</div>
		</InvoiceProvider>
	)
}
