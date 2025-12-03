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
import { queryKeys } from "@/constants/queryKeys"
import { equipmentConsumer } from "@/application/client/equipment.client"
import { useSocket } from "@/hooks/use-socket"
import { SOCKET_EVENTS, SocketEventType } from "@/constants/socket-events"

export default function EquipmentDeleteModal() {
	const { update, show, item } = useEquipmentDeleteStore(state => state)
	const tEquipment = useTranslations(langNamespace.equipment)
	const t = useTranslations()
	const queryClient = useQueryClient()

	const { emit: emitEventEquipment, socket } = useSocket({})

	const mut = useMutation({
		mutationFn: () => equipmentConsumer.delete(item?.id ?? ""),
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: [queryKeys.equipment],
			})
			emitEventEquipment(SOCKET_EVENTS.EQUIPMENT.REFRESH_EQUIPMENT, {
				data: item,
				eventName: SOCKET_EVENTS.EQUIPMENT.REFRESH_EQUIPMENT,
				type: SocketEventType.DELETE,
				dispatcherId: socket?.id,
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
					<div className="bg-neutral-100 dark:bg-neutral-800 p-2 rounded-lg">
						<div className="bg-white dark:bg-neutral-700 rounded-lg p-2">
							{item?.name}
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
