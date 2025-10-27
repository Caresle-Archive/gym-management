"use client"
import GeneralDashboardLayout from "@/components/layout/general-dashboard-layout"
import GeneralHeaderSection from "@/components/shared/general-header-section"
import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"
import ClientActions from "./_components/client-actions"
import ClientTable from "./_components/client-table"
import ClientDeleteModal from "./_components/_modal/client-delete-modal"
import ClientFormSection from "./_components/client-form-section"
import GeneralContentWrapper from "@/components/shared/general-content-wrapper"
import ClientFileUploadModal from "./_components/_modal/client-file-upload-modal"
import ClientFileDeleteModal from "./_components/_modal/client-file-delete-modal"
import { useSocket } from "@/hooks/use-socket"
import {
	SOCKET_EVENTS,
	SocketEventData,
	SocketEventType,
} from "@/constants/socket-events"
import { queryKeys } from "@/constants/queryKeys"
import { useQueryClient } from "@tanstack/react-query"
import { Client } from "@/domain/entities/client"

export default function ClientsPage() {
	const t = useTranslations(langNamespace.clients)
	const queryClient = useQueryClient()

	useSocket({
		[SOCKET_EVENTS.CLIENTS.REFRESH_CLIENTS]: (
			data: SocketEventData<Client | null>,
		) => {
			if (!data) return

			const newClient = data.data
			if (!newClient) return

			const previousData = queryClient.getQueryData<Client[]>([
				queryKeys.clients,
			])

			if (!previousData) return

			if (data.type === SocketEventType.ADD_OR_UPDATE) {
				queryClient.setQueryData(
					[queryKeys.clients],
					[...previousData, newClient],
				)
			}

			if (data.type === SocketEventType.DELETE) {
				const filtered = previousData.filter(c => c.id !== newClient.id)
				queryClient.setQueryData([queryKeys.clients], filtered)
			}
		},
	})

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
					<ClientTable />
				</GeneralContentWrapper>
			</GeneralDashboardLayout>
			<ClientFormSection />
		</div>
	)
}
