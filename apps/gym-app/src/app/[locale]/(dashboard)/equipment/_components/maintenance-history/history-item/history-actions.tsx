import Icons from "@/components/icons"
import { Button, Tooltip } from "@heroui/react"
import React from "react"

export default function HistoryActions() {
	return (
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
	)
}
