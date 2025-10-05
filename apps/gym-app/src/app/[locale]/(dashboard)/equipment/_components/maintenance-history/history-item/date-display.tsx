import Icons from "@/components/icons"
import React, { useMemo } from "react"
import { useHistory } from "../../../_hooks/use-history"
import { maintenanceStatus } from "@/constants/maintenanceActions"
import { EquipmentHistorySchedule } from "@/domain/entities/equipment"
import moment from "moment"

export default function DateDisplay() {
	const { history } = useHistory()
	const date = useMemo(() => {
		if (!history.meta) return null
		if (history.actionType === maintenanceStatus.scheduled.key) {
			const meta: EquipmentHistorySchedule =
				history.meta as EquipmentHistorySchedule

			return meta.startDate
		}
	}, [history])

	if (!date) return <></>

	return (
		<div className="flex items-center gap-2 text-slate-500 text-sm">
			<Icons.Misc.Calendar />
			<span>{moment(date).format("MMM D, YYYY")}</span>
		</div>
	)
}
