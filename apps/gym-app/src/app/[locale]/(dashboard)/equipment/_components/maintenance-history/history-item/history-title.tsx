import { maintenanceStatus } from "@/constants/maintenanceActions"
import { EquipmentHistory } from "@/domain/entities/equipment"
import { Chip } from "@heroui/react"
import React from "react"
import { useHistory } from "../../../_hooks/use-history"

export default function HistoryTitle() {
	const { history } = useHistory()

	const actionType =
		Object.entries(maintenanceStatus).find(
			([key, value]) => value.key === history.actionType,
		)?.[1] || maintenanceStatus.unknown

	const ActionChip = () => {
		if (actionType.key === maintenanceStatus.unknown.key) return <></>
		return (
			<Chip color="primary" size="sm">
				{actionType.label}
			</Chip>
		)
	}

	return (
		<div className="flex items-center justify-between">
			<h1 className="font-bold">{history.equipmentName}</h1>
			<ActionChip />
		</div>
	)
}
