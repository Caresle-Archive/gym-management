"use client"
import GeneralDashboardLayout from "@/components/layout/general-dashboard-layout"
import GeneralHeaderSection from "@/components/shared/general-header-section"
import NoDataFound from "@/components/shared/no-data-found"
import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"
import React from "react"
import EquipmentActions from "./_components/equipment-actions"
import EquipmentSummary from "./_components/equipment-summary"
import EquipmentTable from "./_components/equipment-table"
import EquipmentDeleteModal from "./_components/_modal/equipment-delete-modal"
import EquipmentCategoryDeleteModal from "./_components/_modal/equipment-category-delete-modal"
import EquipmentFormSection from "./_components/equipment-form-section"
import { EquipmentProvider } from "./_hooks/use-equipment"

export default function EquipmentPage() {
	const t = useTranslations(langNamespace.equipment)

	return (
		<EquipmentProvider>
			<div className="flex h-full overflow-y-auto">
				<EquipmentDeleteModal />
				<EquipmentCategoryDeleteModal />

				<GeneralDashboardLayout>
					<GeneralHeaderSection
						title={t("title")}
						description={t("description")}
						actions={<EquipmentActions />}
					/>
					<EquipmentSummary />

					<div className="bg-slate-100 flex-1 rounded-lg flex flex-col p-2">
						{/* <NoDataFound msg={t("noData")} /> */}
						<EquipmentTable />
					</div>
				</GeneralDashboardLayout>

				<EquipmentFormSection />
			</div>
		</EquipmentProvider>
	)
}
