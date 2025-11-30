"use client"

import Icons from "@/components/icons"
import { Button } from "@heroui/react"
import { createColumnHelper } from "@tanstack/react-table"
import { useRoleStore } from "./_states/role.state"
import { Permission, Role } from "@/domain/entities/roles"
import { useRoleDeleteStore } from "./_states/role-delete.state"

const columnHelper = createColumnHelper()

export const useColumnsRoles = () => {
	const { update: updateRole, updatePermissionMap } = useRoleStore.getState()
	const { update: updateRoleDelete } = useRoleDeleteStore.getState()

	return [
		columnHelper.accessor("name", {
			header: "Name",
			cell: info => info.getValue(),
		}),
		columnHelper.accessor("actions", {
			header: "Actions",
			cell: ({ row }) => {
				const role = row.original as Role

				const onEditRole = () => {
					const permissionRole = role.permissions || []
					const permissionMap = new Map<string, Permission | null>()

					permissionRole.forEach(permission => {
						permissionMap.set(permission.id, permission)
					})

					updatePermissionMap(permissionMap)
					updateRole({ show: true, item: role })
				}

				const onDeleteRole = () => {
					updateRoleDelete({ show: true, item: role })
				}

				return (
					<div className="flex items-center gap-2">
						<Button
							isIconOnly
							variant="flat"
							color="secondary"
							onPress={onEditRole}
						>
							<Icons.Actions.Edit />
						</Button>
						<Button
							isIconOnly
							variant="flat"
							color="danger"
							onPress={onDeleteRole}
						>
							<Icons.Actions.Delete />
						</Button>
					</div>
				)
			},
		}),
	]
}
