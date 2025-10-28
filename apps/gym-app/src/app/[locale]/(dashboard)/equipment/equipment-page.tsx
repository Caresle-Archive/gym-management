"use client"
import GeneralDashboardLayout from "@/components/layout/general-dashboard-layout"
import GeneralHeaderSection from "@/components/shared/general-header-section"
import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"
import EquipmentActions from "./_components/equipment-actions"
import EquipmentSummary from "./_components/equipment-summary"
import EquipmentTable from "./_components/equipment-table"
import EquipmentDeleteModal from "./_components/_modal/equipment-delete-modal"
import EquipmentCategoryDeleteModal from "./_components/_modal/equipment-category-delete-modal"
import EquipmentFormSection from "./_components/equipment-form-section"
import { EquipmentProvider } from "./_hooks/use-equipment"
import GeneralContentWrapper from "@/components/shared/general-content-wrapper"
import { useSocket } from "@/hooks/use-socket"
import {
	SOCKET_EVENTS,
	SocketEventData,
	SocketEventType,
} from "@/constants/socket-events"
import { Equipment, EquipmentCategory } from "@/domain/entities/equipment"
import { queryKeys } from "@/constants/queryKeys"
import { useQueryClient } from "@tanstack/react-query"

export default function EquipmentPage() {
	const t = useTranslations(langNamespace.equipment)

	const queryClient = useQueryClient()

	useSocket({
		[SOCKET_EVENTS.EQUIPMENT.REFRESH_EQUIPMENT]: (
			data: SocketEventData<Equipment | null>,
		) => {
			if (!data) return

			const newEquipment = data.data
			if (!newEquipment) return

			const previousData = queryClient.getQueryData<Equipment[]>([
				queryKeys.equipment,
			])

			if (!previousData) return

			if (data.type === SocketEventType.ADD_OR_UPDATE) {
				queryClient.setQueryData(
					[queryKeys.equipment],
					[...previousData, newEquipment],
				)
			}

			if (data.type === SocketEventType.DELETE) {
				const filtered = previousData.filter(c => c.id !== newEquipment.id)
				queryClient.setQueryData([queryKeys.equipment], filtered)
			}
		},
	})

	useSocket({
		[SOCKET_EVENTS.EQUIPMENT.REFRESH_EQUIPMENT_CATEGORY]: (
			data: SocketEventData<EquipmentCategory | null>,
		) => {
			if (!data) return

			const newEquipmentCategory = data.data
			if (!newEquipmentCategory) return

			const previousData = queryClient.getQueryData<EquipmentCategory[]>([
				queryKeys.equipmentCategory,
			])

			if (!previousData) return

			if (data.type === SocketEventType.ADD_OR_UPDATE) {
				queryClient.setQueryData(
					[queryKeys.equipmentCategory],
					[...previousData, newEquipmentCategory],
				)
			}

			if (data.type === SocketEventType.DELETE) {
				const filtered = previousData.filter(
					c => c.id !== newEquipmentCategory.id,
				)
				queryClient.setQueryData([queryKeys.equipmentCategory], filtered)
			}
		},
	})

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

					<GeneralContentWrapper>
						<EquipmentTable />
					</GeneralContentWrapper>
				</GeneralDashboardLayout>

				<EquipmentFormSection />
			</div>
		</EquipmentProvider>
	)
}
