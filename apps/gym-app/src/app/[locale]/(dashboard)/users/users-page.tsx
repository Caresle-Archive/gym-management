"use client"
import Icons from "@/components/icons"
import GeneralDashboardLayout from "@/components/layout/general-dashboard-layout"
import GeneralContentWrapper from "@/components/shared/general-content-wrapper"
import GeneralHeaderSection from "@/components/shared/general-header-section"
import { langNamespace } from "@/constants/langNamespace"
import { Button } from "@heroui/react"
import { useTranslations } from "next-intl"

const UsersActions = () => {
	const t = useTranslations(langNamespace.users)
	return (
		<div>
			<Button
				startContent={<Icons.Actions.Add />}
				color="primary"
				variant="flat"
			>
				{t("addUser")}
			</Button>
		</div>
	)
}

export default function UsersPage() {
	const t = useTranslations(langNamespace.users)

	return (
		<div className="flex h-full overflow-y-auto">
			<GeneralDashboardLayout>
				<GeneralHeaderSection
					title={t("title")}
					description={t("description")}
					actions={<UsersActions />}
				/>
				<GeneralContentWrapper>
					<div>Future Users table</div>
				</GeneralContentWrapper>
			</GeneralDashboardLayout>
		</div>
	)
}
