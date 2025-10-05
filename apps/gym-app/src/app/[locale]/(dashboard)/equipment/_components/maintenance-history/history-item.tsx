import { EquipmentHistory } from "@/domain/entities/equipment"
import HistoryTitle from "./history-item/history-title"
import TimeSpent from "./history-item/time-spent"
import HistoryActions from "./history-item/history-actions"
import DateDisplay from "./history-item/date-display"
import { HistoryProvider } from "../../_hooks/use-history"

export default function HistoryItem({
	history,
}: {
	history: EquipmentHistory
}) {
	return (
		<HistoryProvider history={history}>
			<div className="border px-3 py-2 border-slate-300 rounded-lg">
				<HistoryTitle />
				<div className="text-slate-500 capitalize">{history.status}</div>
				<div className="flex items-center gap-2 my-1">
					<DateDisplay />
					<TimeSpent />
				</div>
				<p>{history.changeDescription}</p>
				<HistoryActions />
			</div>
		</HistoryProvider>
	)
}
