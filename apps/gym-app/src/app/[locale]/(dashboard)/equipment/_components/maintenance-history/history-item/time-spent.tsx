import Icons from "@/components/icons"
import { maintenanceStatus } from "@/constants/maintenanceActions"
import {
	EquipmentHistory,
	EquipmentHistoryQuickLog,
} from "@/domain/entities/equipment"
import React, { useMemo } from "react"
import { useHistory } from "../../../_hooks/use-history"

export default function TimeSpent() {
	const { history } = useHistory()

	const time = useMemo(() => {
		if (!history.meta) return null
		if (history.actionType !== maintenanceStatus.quickLog.key) return null

		const meta: EquipmentHistoryQuickLog =
			history.meta as EquipmentHistoryQuickLog
		return meta.timeSpent
	}, [history])

	if (!time) return <></>

	return (
		<div className="flex items-center gap-2 text-slate-500 text-sm">
			<Icons.Misc.Clock />
			<span>{time} hours</span>
		</div>
	)
}
