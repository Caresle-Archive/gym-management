"use client"
import GeneralDashboardLayout from "@/components/layout/general-dashboard-layout"
import GeneralHeaderSection from "@/components/shared/general-header-section"
import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"
import React from "react"
import ClientActions from "./_components/client-actions"
import NoDataFound from "@/components/shared/no-data-found"
import ClientForm from "./_components/client-form"
import { useClientStore } from "@/states/client.state"
import ClientTable from "./_components/client-table"
import ClientDeleteModal from "./_components/_modal/client-delete-modal"
import { AnimatePresence } from "framer-motion"

export default function ClientsPage() {
	const t = useTranslations(langNamespace.clients)
	const { show } = useClientStore(state => state)

	return (
		<div className="flex h-full">
			<ClientDeleteModal />

			<GeneralDashboardLayout>
				<GeneralHeaderSection
					title={t("title")}
					description={t("description")}
					actions={<ClientActions />}
				/>
				<div className="bg-slate-100 flex-1 rounded-lg flex flex-col p-2">
					{/* <NoDataFound msg={t("noData")} /> */}
					<ClientTable />
				</div>
			</GeneralDashboardLayout>
			<AnimatePresence>{show && <ClientForm />}</AnimatePresence>
		</div>
	)
}
