import Icons from "@/components/icons"
import { EquipmentHistory } from "@/domain/entities/equipment"
import { Button, Chip, Tooltip } from "@heroui/react"
import React from "react"

export default function HistoryItem({
	history,
}: {
	history: EquipmentHistory
}) {
	return (
		<div className="border px-3 py-2 border-slate-300 rounded-lg">
			<div className="flex items-center justify-between">
				<h1 className="font-bold">{history.equipmentName}</h1>
				<Chip color="primary" size="sm">
					{history.actionType}
				</Chip>
			</div>
			<div className="text-slate-500">{history.status}</div>
			<div className="flex items-center gap-2 my-1">
				<div className="flex items-center gap-2 text-slate-500 text-sm">
					<Icons.Misc.Calendar />
					<span>Nov 20, 2024</span>
				</div>
				<div className="flex items-center gap-2 text-slate-500 text-sm">
					<Icons.Misc.Clock />
					<span>2.5 hours</span>
				</div>
			</div>
			<p>{history.changeDescription}</p>
			<div className="flex items-center justify-end gap-1">
				<Tooltip color="success" content="Accept history record">
					<Button isIconOnly variant="flat" color="success">
						<Icons.Actions.Accept />
					</Button>
				</Tooltip>
				<Tooltip color="danger" content="Delete history record">
					<Button isIconOnly variant="flat" color="danger">
						<Icons.Actions.Delete />
					</Button>
				</Tooltip>
			</div>
		</div>
	)
}
