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
import { queryKeys } from "@/constants/queryKeys"
import { equipmentCategoryConsumer } from "@/application/client/equipment-category.client"
import { useSocket } from "@/hooks/use-socket"
import { SOCKET_EVENTS, SocketEventType } from "@/constants/socket-events"

export default function EquipmentCategoryDeleteModal() {
	const { update, show, item, closeModal } = useEquipmentCategoryDeleteStore(
		state => state,
	)
	const tEquipment = useTranslations(langNamespace.equipment)
	const t = useTranslations()
	const queryClient = useQueryClient()

	const { emit: emitEventCategory, socket } = useSocket({})

	const mut = useMutation({
		mutationFn: () => equipmentCategoryConsumer.delete(item.id),
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: [queryKeys.equipmentCategory],
			})

			emitEventCategory(SOCKET_EVENTS.EQUIPMENT.REFRESH_EQUIPMENT_CATEGORY, {
				data: item,
				eventName: SOCKET_EVENTS.EQUIPMENT.REFRESH_EQUIPMENT_CATEGORY,
				type: SocketEventType.DELETE,
				dispatcherId: socket?.id,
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
					<div className="bg-neutral-100 dark:bg-neutral-800 p-2 rounded-lg">
						<div className="bg-white dark:bg-neutral-700 p-2 rounded-lg">
							{item.name}
						</div>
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
