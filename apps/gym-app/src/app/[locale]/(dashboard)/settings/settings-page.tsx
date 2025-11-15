"use client"
import GeneralDashboardLayout from "@/components/layout/general-dashboard-layout"
import GeneralHeaderSection from "@/components/shared/general-header-section"
import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"
import SettingsContent from "./_components/settings-content"
import { SettingsProvider } from "./_hooks/use-settings"
import PasswordChangeModal from "./_components/_modals/password-change-modal"
import DeleteAccountModal from "./_components/_modals/delete-account-modal"
import LoginSessionModal from "./_components/_modals/login-sessions-modal"
import SharingOptionModal from "./_components/invoicing/modals/sharing-option-modal"

const Modals = () => {
	return (
		<>
			<PasswordChangeModal />
			<DeleteAccountModal />
			<LoginSessionModal />
			<SharingOptionModal />
		</>
	)
}

export default function SettingsPage() {
	const t = useTranslations(langNamespace.settings)

	return (
		<SettingsProvider>
			{/* Modals */}
			<Modals />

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
