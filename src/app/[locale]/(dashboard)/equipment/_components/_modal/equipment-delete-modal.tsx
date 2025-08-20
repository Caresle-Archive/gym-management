"use client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import {
	Button,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
} from "@heroui/react"
import { useTranslations } from "next-intl"
import React from "react"
import { useEquipmentDeleteStore } from "../../_states/equipment-delete.state"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { equipmentConsumer } from "@/application/services/equipment.service"
import { queryKeys } from "@/constants/queryKeys"

export default function EquipmentDeleteModal() {
	const { update, show, item } = useEquipmentDeleteStore(state => state)
	const tEquipment = useTranslations(langNamespace.equipment)
	const t = useTranslations()
	const queryClient = useQueryClient()

	const mut = useMutation({
		mutationFn: () => equipmentConsumer.delete(item?.id ?? ""),
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: [queryKeys.equipment],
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
					{tEquipment("formDelete")}
				</ModalHeader>
				<ModalBody>
					<p>{tEquipment("formDeleteMsg")}</p>
					<div className="bg-slate-100 p-2 rounded-lg">
						<div className="bg-white rounded-lg p-2">{item?.name}</div>
					</div>
				</ModalBody>
				<ModalFooter>
					<Button
						variant="ghost"
						onPress={() => update({ show: false })}
						disabled={mut.isPending}
					>
						{t("cancel")}
					</Button>
					<Button
						color="danger"
						disabled={mut.isPending}
						onPress={() => mut.mutate()}
					>
						{t("delete")}
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	)
}
