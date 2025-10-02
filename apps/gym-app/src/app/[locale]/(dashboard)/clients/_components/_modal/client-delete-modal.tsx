"use client"
import { clientConsumer } from "@/application/client/client.client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { queryKeys } from "@/constants/queryKeys"
import { useClientDeleteStore } from "@/app/[locale]/(dashboard)/clients/_states/client-delete.state"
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
import React from "react"

export default function ClientDeleteModal() {
	const { update, show, item } = useClientDeleteStore(state => state)
	const tClient = useTranslations(langNamespace.clients)
	const t = useTranslations()
	const queryClient = useQueryClient()

	const mut = useMutation({
		mutationFn: async () => item?.id && clientConsumer.delete(item.id),
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: [queryKeys.clients],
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
					{tClient("formDelete")}
				</ModalHeader>
				<ModalBody>
					<p>{tClient("formDeleteMsg")}</p>
					<div className="bg-slate-100 p-2 rounded-lg">
						<div className="bg-white rounded-lg p-2">{item?.name}</div>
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
