import { useMutation } from "@tanstack/react-query"
import { useEquipmentMaintenanceStore } from "../_states/equipment-maintenance.state"
import { EquipmentHistory } from "@/domain/entities/equipment"
import { equipmentHistoryConsumer } from "@/application/client/equipment-history.client"

interface MaintenanceMutationProps {
	onSuccess?: () => void
	onError?: (error: unknown) => void
}

export function useMaintenanceMutation({
	onSuccess,
	onError,
}: MaintenanceMutationProps = {}) {
	return useMutation({
		mutationFn: (history: EquipmentHistory) =>
			equipmentHistoryConsumer.createHistory(history),
		onSuccess: onSuccess || defaultOnSuccess,
		onError,
	})
}

const defaultOnSuccess = () => {
	const { update } = useEquipmentMaintenanceStore.getState()

	update({ show: false, item: null })
}
