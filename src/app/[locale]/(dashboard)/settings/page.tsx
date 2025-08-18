import GeneralDashboardLayout from "@/components/layout/general-dashboard-layout"
import GeneralHeaderSection from "@/components/shared/general-header-section"
import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"
import React from "react"
import SettingsContent from "./_components/settings-content"

export default function SettingsPage() {
	const t = useTranslations(langNamespace.settings)
	return (
		<div className="flex h-full">
			<GeneralDashboardLayout>
				<GeneralHeaderSection
					title={t("title")}
					description={t("description")}
					actions={<></>}
				/>

				{/* <div className="bg-slate-100 flex-1 rounded-lg flex flex-col p-2"> */}
				<SettingsContent />
				{/* </div> */}
			</GeneralDashboardLayout>
		</div>
	)
}
