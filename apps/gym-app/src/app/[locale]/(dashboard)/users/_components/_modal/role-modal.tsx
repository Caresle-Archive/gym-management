"use client"
import Icons from "@/components/icons"
import {
	Autocomplete,
	Button,
	Input,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
} from "@heroui/react"
import { useTranslations } from "next-intl"
import { langNamespace } from "@/constants/langNamespace"
import { useRoleStore } from "../../_states/role.state"
import PermissionItem from "../permission-item"
import { useMutation, useQuery } from "@tanstack/react-query"
import { queryKeys } from "@/constants/queryKeys"
import { permissionConsumer } from "@/application/client/permission.client"
import { rolesConsumer } from "@/application/client/roles.client"
import { Permission, Role } from "@/domain/entities/roles"
import { useState } from "react"
import { roleValidator } from "@/domain/validators/role.validator"

export default function RoleModal() {
	const { update, show, item } = useRoleStore(state => state)
	const t = useTranslations()
	const tUsers = useTranslations(langNamespace.users)
	const [permissionsMap, setPermissionsMap] = useState<
		Map<string, Permission | null>
	>(new Map())

	const mut = useMutation({
		mutationFn: (role: Role) => {
			if (!role.id) return rolesConsumer.createRole(role)
			return rolesConsumer.updateRole(role)
		},
		onSuccess: () => {
			update({ show: false })
		},
	})

	const QPermissions = useQuery({
		queryKey: [queryKeys.permissions],
		queryFn: () => permissionConsumer.getAll(),
		enabled: show,
	})

	const QRoles = useQuery({
		queryKey: [queryKeys.roles],
		queryFn: () => rolesConsumer.getAllRoles(),
		enabled: show,
	})

	const permissions = QPermissions.data ?? []
	const roles = QRoles.data ?? []

	const onSubmit = () => {
		console.log(item)
		console.log(roles)
		const arr = Array.from(permissionsMap.values())
		const selectedPermissions = arr.filter(
			(permission): permission is Permission => !!permission,
		)

		console.log(selectedPermissions)

		const validated = roleValidator.safeParse({
			permissions: selectedPermissions,
			name: item?.name || "",
		})

		if (!validated.success) {
			console.log(validated.error)
			return
		}

		console.log(validated.data)
	}

	const onTogglePermission = (permission: Permission, enabled: boolean) => {
		setPermissionsMap(prev =>
			prev.set(permission.id, enabled ? permission : null),
		)
	}

	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			size="5xl"
		>
			<ModalContent>
				<ModalHeader className="flex items-center gap-2">
					<Icons.Misc.Users />
					{tUsers("modalTitle")}
				</ModalHeader>
				<ModalBody>
					<div className="grid grid-cols-2 gap-2">
						<Input
							placeholder="Role Name"
							label="Role Name"
							startContent={<Icons.Misc.User />}
						/>
					</div>
					<div className="flex flex-col overflow-y-auto h-[350px] bg-neutral-100 rounded-lg">
						<div className="mt-2 grid grid-cols-2 overflow-y-auto h-fit p-2 gap-2">
							{permissions.map((permission, index) => (
								<PermissionItem
									key={index}
									permission={permission}
									onToggle={onTogglePermission}
								/>
							))}
						</div>
					</div>
				</ModalBody>
				<ModalFooter>
					<Button variant="ghost" onPress={() => update({ show: false })}>
						{t("cancel")}
					</Button>
					<Button color="primary" onPress={onSubmit}>
						{t("confirm")}
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	)
}
