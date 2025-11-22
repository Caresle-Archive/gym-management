import { Chip, Switch } from "@heroui/react"
import React from "react"

export default function PermissionItem() {
	return (
		<div className="bg-white rounded-lg p-2 flex items-center justify-between transition-all ring-0 hover:ring-2 hover:ring-primary-300 cursor-pointer hover:bg-primary-50">
			<div className="flex items-center gap-2">
				<Chip color="secondary" variant="flat">
					READ
				</Chip>
				<div>Permission</div>
			</div>
			<Switch />
		</div>
	)
}
