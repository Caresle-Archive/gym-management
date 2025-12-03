"use client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { queryKeys } from "@/constants/queryKeys"
import {
	Button,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
} from "@heroui/react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useTranslations } from "next-intl"
import { useClientFileDeleteStore } from "../../_states/client-file-delete.state"
import { fileConsumer } from "@/application/client/file.client"

export default function ClientFileDeleteModal() {
	const { update, show, item } = useClientFileDeleteStore(state => state)
	const tClient = useTranslations(langNamespace.clients)
	const t = useTranslations()
	const queryClient = useQueryClient()

	const mut = useMutation({
		mutationFn: async () => item?.id && fileConsumer.deleteClientFile(item.id),
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: [queryKeys.clientFiles, { clientId: item?.clientId }],
			})
			update({ show: false })
		},
	})

	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			size="xl"
		>
			<ModalContent>
				<ModalHeader className="text-red-500 flex items-center gap-2">
					<Icons.Misc.Users />
					{tClient("files.deleteFile")}
				</ModalHeader>
				<ModalBody>
					<p>{tClient("files.deleteFileMsg")}</p>
					<div className="bg-neutral-100 dark:bg-neutral-800 p-2 rounded-lg">
						<div className="bg-white dark:bg-neutral-700 rounded-lg p-2">
							{item?.name}
						</div>
					</div>
				</ModalBody>
				<ModalFooter>
					<Button variant="ghost" onPress={() => update({ show: false })}>
						{t("cancel")}
					</Button>
					<Button color="danger" onPress={() => mut.mutate()}>
						{t("delete")}
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	)
}
