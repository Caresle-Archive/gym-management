"use client"
import GeneralDashboardLayout from "@/components/layout/general-dashboard-layout"
import GeneralHeaderSection from "@/components/shared/general-header-section"
import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"
import React from "react"
import SettingsContent from "./_components/settings-content"
import { SettingsProvider } from "./_hooks/use-settings"

export default function SettingsPage() {
	const t = useTranslations(langNamespace.settings)

	return (
		<SettingsProvider>
			<div className="flex h-full overflow-y-auto">
				<GeneralDashboardLayout>
					<GeneralHeaderSection
						title={t("title")}
						description={t("description")}
						actions={<></>}
					/>
					<SettingsContent />
				</GeneralDashboardLayout>
			</div>
		</SettingsProvider>
	)
}
