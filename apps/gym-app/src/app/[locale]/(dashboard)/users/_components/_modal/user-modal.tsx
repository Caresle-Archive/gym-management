"use client"
import Icons from "@/components/icons"
import {
	Button,
	Input,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
	Select,
	SelectItem,
} from "@heroui/react"
import { useTranslations } from "next-intl"
import { useUserStore } from "../../_states/user.state"
import { langNamespace } from "@/constants/langNamespace"
import { User } from "@/domain/entities/auth"
import { useMemo, useState } from "react"
import { useUserSection } from "../../_hook/use-user-section"
import PermissionItem from "../permission-item"
import { userValidator } from "@/domain/validators/auth.validator"
import z from "zod"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { authConsumer } from "@/application/client/auth.client"
import { queryKeys } from "@/constants/queryKeys"

const SelectRoleAlert = () => {
	return (
		<div className="mt-2 flex flex-col justify-center items-center overflow-y-auto bg-warning-50 dark:bg-warning-900/20 text-warning dark:text-warning-400 rounded-lg p-2 gap-2 font-semibold">
			<Icons.Misc.HelpCircle className="size-28" />
			<p>Please select a role to load associated permissions.</p>
		</div>
	)
}

export default function UserModal() {
	const { update, show, item } = useUserStore(state => state)
	const t = useTranslations()
	const tUsers = useTranslations(langNamespace.users)
	const queryClient = useQueryClient()

	const { roles } = useUserSection()

	const selectedRole = useMemo(() => {
		const role = roles.find(
			r => r.name.toUpperCase() === item?.role?.toUpperCase(),
		)
		return role
	}, [roles, item?.role])

	const [password, setPassword] = useState("")
	const [confirmPassword, setConfirmPassword] = useState("")

	const mut = useMutation({
		mutationFn: (user: User & { password: string }) => {
			if (user.id) return authConsumer.updateUser(user)
			return authConsumer.createUser(user)
		},
		onSuccess: () => {
			update({ show: false })
			setPassword("")
			setConfirmPassword("")

			queryClient.invalidateQueries({ queryKey: [queryKeys.users] })
		},
	})

	const onSubmit = () => {
		if (password.trim() !== confirmPassword.trim()) {
			return
		}

		const validated = userValidator.safeParse({ ...item, password })

		if (!validated.success) {
			const errors = z.flattenError(validated.error).fieldErrors
			console.error("Validation errors:", errors)
			return
		}

		mut.mutate({
			...validated.data,
			id: item?.id ?? "",
			email: item?.email || "",
			createdAt: null,
			updatedAt: null,
		})
	}

	const PermissionList = () => {
		const permissions = selectedRole?.permissions || []
		return (
			<div className="mt-2 max-h-64 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-2 p-2 bg-neutral-100 dark:bg-neutral-900 rounded-lg">
				{permissions.map(permission => (
					<PermissionItem
						key={permission.id}
						permission={permission}
						isEditable={false}
					/>
				))}
			</div>
		)
	}

	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			size="4xl"
		>
			<ModalContent>
				<ModalHeader className="flex items-center gap-2 dark:text-neutral-100">
					<Icons.Misc.Users />
					{tUsers("modalTitle")}
				</ModalHeader>
				<ModalBody>
					<div className="grid grid-cols-2 gap-2">
						<Input
							placeholder="Username"
							label="Username"
							startContent={<Icons.Misc.User />}
							value={item?.username ?? ""}
							onChange={e =>
								update({
									item: { ...(item as User), username: e.target.value },
								})
							}
						/>
						<Input
							placeholder="Email"
							label="Email"
							type="email"
							startContent={<Icons.Misc.User />}
							value={item?.email ?? ""}
							onChange={e =>
								update({
									item: { ...(item as User), email: e.target.value },
								})
							}
						/>
						<Input
							placeholder="Password"
							label="Password"
							type="password"
							startContent={<Icons.Misc.User />}
							value={password ?? ""}
							onChange={e => setPassword(e.target.value)}
						/>
						<Input
							placeholder="Password"
							label="Password"
							type="password"
							startContent={<Icons.Misc.User />}
							value={confirmPassword ?? ""}
							onChange={e => setConfirmPassword(e.target.value)}
						/>
					</div>
					<Select
						label="Select Role"
						placeholder="Role A"
						selectedKeys={[item?.role ?? ""]}
						onSelectionChange={e => {
							update({
								item: {
									...(item as User),
									role: e.currentKey!,
								},
							})
						}}
					>
						{roles.map(role => (
							<SelectItem key={role.name}>{role.name}</SelectItem>
						))}
					</Select>
					{!selectedRole && <SelectRoleAlert />}
					{selectedRole && <PermissionList />}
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
