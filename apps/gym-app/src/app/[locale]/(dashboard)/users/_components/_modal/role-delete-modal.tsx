"use client"
import Icons from "@/components/icons"
import {
	Button,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
} from "@heroui/react"
import { useTranslations } from "next-intl"
import { langNamespace } from "@/constants/langNamespace"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { queryKeys } from "@/constants/queryKeys"
import { rolesConsumer } from "@/application/client/roles.client"
import { Role } from "@/domain/entities/roles"
import { useRoleDeleteStore } from "../../_states/role-delete.state"

export default function RoleDeleteModal() {
	const { update, show, item } = useRoleDeleteStore(state => state)
	const t = useTranslations()
	const tUsers = useTranslations(langNamespace.users)
	const queryClient = useQueryClient()

	const mut = useMutation({
		mutationFn: (role: Role) => {
			return rolesConsumer.deleteRole(role.id)
		},
		onSuccess: () => {
			update({ show: false })
			queryClient.invalidateQueries({ queryKey: [queryKeys.roles] })
		},
	})

	const onSubmit = () => {
		if (!item) return

		mut.mutate(item)
	}

	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			size="xl"
		>
			<ModalContent>
				<ModalHeader className="flex items-center gap-2 text-danger">
					<Icons.Misc.Users />
					{tUsers("modalTitle")}
				</ModalHeader>
				<ModalBody>
					<div className="bg-neutral-100 p-2 rounded-lg">
						<div className="bg-white rounded-lg p-2">
							<span className="font-semibold">Role name: </span>
							{item?.name}
						</div>
					</div>
				</ModalBody>
				<ModalFooter>
					<Button variant="ghost" onPress={() => update({ show: false })}>
						{t("cancel")}
					</Button>
					<Button color="danger" onPress={onSubmit}>
						{t("confirm")}
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	)
}
