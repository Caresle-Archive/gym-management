"use client"

import Icons from "@/components/icons"
import { User } from "@/domain/entities/auth"
import { Button, Chip, Switch } from "@heroui/react"
import { createColumnHelper } from "@tanstack/react-table"
import { useUserStore } from "./_states/user.state"
import { useUserDeleteStore } from "./_states/user-delete.state"

const columnHelper = createColumnHelper()

export const useColumnsUsers = () => {
	const { update: updateEdit } = useUserStore.getState()
	const { update: updateDelete } = useUserDeleteStore.getState()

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
			cell: ({ row }) => {
				const item = row.original as User

				const onOpenEdit = () => {
					updateEdit({ show: true, item })
				}

				const onOpenDelete = () => {
					updateDelete({ show: true, item })
				}

				return (
					<div className="flex items-center gap-2">
						<Button
							isIconOnly
							variant="flat"
							color="secondary"
							onPress={onOpenEdit}
						>
							<Icons.Actions.Edit />
						</Button>
						<Button
							isIconOnly
							variant="flat"
							color="danger"
							onPress={onOpenDelete}
						>
							<Icons.Actions.Delete />
						</Button>
					</div>
				)
			},
		}),
	]
}
