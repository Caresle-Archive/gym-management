"use client"

import Icons from "@/components/icons"
import { Button, Chip, Switch } from "@heroui/react"
import { createColumnHelper } from "@tanstack/react-table"

const columnHelper = createColumnHelper()

export const useColumnsUsers = () => {
	return [
		columnHelper.accessor("id", {
			header: "User ID",
			cell: info => info.getValue(),
		}),
		columnHelper.accessor("username", {
			header: "Name",
			cell: info => info.getValue(),
		}),
		columnHelper.accessor("email", {
			header: "Email",
			cell: info => info.getValue(),
		}),
		columnHelper.accessor("role", {
			header: "Role",
			cell: info => <Chip variant="flat">{info.getValue()}</Chip>,
		}),
		columnHelper.accessor("status", {
			header: "Status",
			cell: () => <Switch />,
		}),
		columnHelper.accessor("actions", {
			header: "Actions",
			cell: info => (
				<div className="flex items-center gap-2">
					<Button isIconOnly variant="flat" color="secondary">
						<Icons.Actions.Edit />
					</Button>
					<Button isIconOnly variant="flat" color="danger">
						<Icons.Actions.Delete />
					</Button>
				</div>
			),
		}),
	]
}
