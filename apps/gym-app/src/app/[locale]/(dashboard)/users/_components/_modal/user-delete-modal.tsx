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
import { User } from "@/domain/entities/auth"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { authConsumer } from "@/application/client/auth.client"
import { queryKeys } from "@/constants/queryKeys"
import { useUserDeleteStore } from "../../_states/user-delete.state"

export default function UserDeleteModal() {
	const { update, show, item } = useUserDeleteStore(state => state)
	const t = useTranslations()
	const tUsers = useTranslations(langNamespace.users)
	const queryClient = useQueryClient()

	const mut = useMutation({
		mutationFn: (user: User) => {
			return authConsumer.deleteAccountByAdmin(user.id)
		},
		onSuccess: () => {
			update({ show: false })
			queryClient.invalidateQueries({ queryKey: [queryKeys.users] })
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
				<ModalHeader className="flex items-center gap-2 text-danger dark:text-red-400">
					<Icons.Misc.Users />
					{tUsers("modalTitle")}
				</ModalHeader>
				<ModalBody>
					<div className="dark:text-neutral-300">
						<p>
							<span className="font-semibold">Username:</span>
							{item?.username}
						</p>
						<p>
							<span className="font-semibold">Email:</span>
							{item?.email}
						</p>
						<p>
							<span className="font-semibold">Role:</span>
							{item?.role}
						</p>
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
