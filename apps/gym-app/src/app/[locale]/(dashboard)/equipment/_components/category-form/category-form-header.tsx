"use client"
import { queryKeys } from "@/constants/queryKeys"
import { EquipmentCategory } from "@/domain/entities/equipment"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useEquipmentCategoryStore } from "../../_states/equipment-category.state"
import { useTranslations } from "next-intl"
import { langNamespace } from "@/constants/langNamespace"
import { equipmentCategoryValidator } from "@/domain/validators/equipment.validator"
import z from "zod"
import { addToast, Button } from "@heroui/react"
import Icons from "@/components/icons"
import { equipmentCategoryConsumer } from "@/application/client/equipment-category.client"
import { useSocket } from "@/hooks/use-socket"
import { SOCKET_EVENTS, SocketEventType } from "@/constants/socket-events"

const Title = () => {
	const t = useTranslations()
	const tEquipment = useTranslations(langNamespace.equipment)
	const { item, setItem } = useEquipmentCategoryStore(state => state)

	const isEdit = item.id?.length > 0
	const title = isEdit
		? tEquipment("formCategoryTitleEdit")
		: tEquipment("formCategoryTitle")

	return (
		<div className="flex items-center gap-2">
			<h2 className="text-xl font-semibold">{title}</h2>
			{isEdit && (
				<Button onPress={() => setItem({ id: "", name: "" })}>
					{t("cancel")}
				</Button>
			)}
		</div>
	)
}

export default function CategoryFormHeader() {
	const t = useTranslations()
	const queryClient = useQueryClient()
	const { closeModal, update } = useEquipmentCategoryStore.getState()
	const { emit: emitEventCategory, socket } = useSocket({})

	const mut = useMutation({
		mutationFn: async (item: EquipmentCategory) =>
			equipmentCategoryConsumer.create(item),
		onSuccess: (equipmentCategory: EquipmentCategory) => {
			queryClient.invalidateQueries({
				queryKey: [queryKeys.equipmentCategory],
			})
			emitEventCategory(SOCKET_EVENTS.EQUIPMENT.REFRESH_EQUIPMENT_CATEGORY, {
				data: equipmentCategory,
				eventName: SOCKET_EVENTS.EQUIPMENT.REFRESH_EQUIPMENT_CATEGORY,
				type: SocketEventType.ADD_OR_UPDATE,
				dispatcherId: socket?.id,
			})
			update({ item: { id: "", name: "" } })
			// closeModal()
		},
	})

	const onCloseForm = () => {
		closeModal()
	}

	const onSaveForm = () => {
		const body = useEquipmentCategoryStore.getState().item
		body.id = `temp-${Date.now()}`

		const validated = equipmentCategoryValidator.safeParse(body)

		if (!validated.success) {
			const errors = z.flattenError(validated.error).fieldErrors
			update({ errors })
			addToast({
				title: t("validationError"),
				color: "danger",
				timeout: 800,
			})
			return
		}

		update({ errors: {} })
		mut.mutate(validated.data)
	}

	return (
		<div className="flex items-center justify-between mb-2">
			<div className="flex items-center gap-2">
				<Button isIconOnly variant="light" onPress={onCloseForm}>
					<Icons.Actions.Close className="size-5" />
				</Button>
				<Title />
			</div>
			<Button
				color="primary"
				variant="solid"
				onPress={onSaveForm}
				disabled={mut.isPending}
			>
				{t("save")}
			</Button>
		</div>
	)
}
