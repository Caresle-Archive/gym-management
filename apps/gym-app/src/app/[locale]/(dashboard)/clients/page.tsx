"use client"
import GeneralDashboardLayout from "@/components/layout/general-dashboard-layout"
import GeneralHeaderSection from "@/components/shared/general-header-section"
import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"
import React from "react"
import ClientActions from "./_components/client-actions"
import NoDataFound from "@/components/shared/no-data-found"
import ClientTable from "./_components/client-table"
import ClientDeleteModal from "./_components/_modal/client-delete-modal"
import ClientFormSection from "./_components/client-form-section"
import GeneralContentWrapper from "@/components/shared/general-content-wrapper"
import ClientFileUploadModal from "./_components/_modal/client-file-upload-modal"
import ClientFileDeleteModal from "./_components/_modal/client-file-delete-modal"

export default function ClientsPage() {
	const t = useTranslations(langNamespace.clients)

	return (
		<div className="flex h-full overflow-y-auto">
			<ClientDeleteModal />
			<ClientFileUploadModal />
			<ClientFileDeleteModal />

			<GeneralDashboardLayout>
				<GeneralHeaderSection
					title={t("title")}
					description={t("description")}
					actions={<ClientActions />}
				/>
				<GeneralContentWrapper>
					{/* <NoDataFound msg={t("noData")} /> */}
					<ClientTable />
				</GeneralContentWrapper>
			</GeneralDashboardLayout>
			<ClientFormSection />
		</div>
	)
}
