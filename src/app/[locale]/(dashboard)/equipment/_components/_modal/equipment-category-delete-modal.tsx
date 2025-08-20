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
import { useEquipmentCategoryDeleteStore } from "../../_states/equipment-category-delete.state"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { equipmentCategoryConsumer } from "@/application/services/equipment-category.service"
import { queryKeys } from "@/constants/queryKeys"

export default function EquipmentCategoryDeleteModal() {
	const { update, show, item, closeModal } = useEquipmentCategoryDeleteStore(
		state => state,
	)
	const tEquipment = useTranslations(langNamespace.equipment)
	const t = useTranslations()
	const queryClient = useQueryClient()

	const mut = useMutation({
		mutationFn: () => equipmentCategoryConsumer.delete(item.id),
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: [queryKeys.equipmentCategory],
			})
			closeModal()
		},
	})

	const onDelete = () => {
		mut.mutate()
	}

	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			size="xl"
		>
			<ModalContent>
				<ModalHeader className="text-red-500 flex items-center gap-2">
					<Icons.Misc.Users />
					{tEquipment("formCategoryDelete")}
				</ModalHeader>
				<ModalBody>
					<p>{tEquipment("formCategoryDeleteMsg")}</p>
					<div className="bg-slate-100 p-2 rounded-lg">
						<div className="bg-white p-2 rounded-lg">{item.name}</div>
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
					<Button color="danger" onPress={onDelete} disabled={mut.isPending}>
						{t("delete")}
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	)
}
