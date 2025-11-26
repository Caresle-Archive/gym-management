"use client"
import Icons from "@/components/icons"
import GeneralDashboardLayout from "@/components/layout/general-dashboard-layout"
import GeneralContentWrapper from "@/components/shared/general-content-wrapper"
import GeneralHeaderSection from "@/components/shared/general-header-section"
import { langNamespace } from "@/constants/langNamespace"
import { Button } from "@heroui/react"
import { useTranslations } from "next-intl"
import UserModal from "./_components/_modal/user-modal"
import { useUserStore } from "./_states/user.state"
import RoleModal from "./_components/_modal/role-modal"
import { useRoleStore } from "./_states/role.state"
import UsersTable from "./_components/users-table"

const UsersActions = () => {
	const t = useTranslations(langNamespace.users)
	const { update } = useUserStore.getState()
	const { update: updateRole } = useRoleStore.getState()

	const onOpenCreate = () => {
		update({ show: true, item: null })
	}

	const onOpenCreateRole = () => {
		updateRole({ show: true, item: null })
	}

	return (
		<div className="flex items-center gap-2">
			<Button
				startContent={<Icons.Actions.Settings />}
				color="secondary"
				variant="flat"
				onPress={onOpenCreateRole}
			>
				Create Role
			</Button>
			<Button
				startContent={<Icons.Actions.Add />}
				color="primary"
				variant="flat"
				onPress={onOpenCreate}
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
			<UserModal />
			<RoleModal />

			<GeneralDashboardLayout>
				<GeneralHeaderSection
					title={t("title")}
					description={t("description")}
					actions={<UsersActions />}
				/>
				<GeneralContentWrapper>
					<UsersTable />
				</GeneralContentWrapper>
			</GeneralDashboardLayout>
		</div>
	)
}
