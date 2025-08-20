"use client"
import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"
import React from "react"
import { useEquipmentStore } from "../../_states/equipment.state"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { Equipment } from "@/domain/entities/equipment"
import { equipmentConsumer } from "@/application/services/equipment.service"
import { queryKeys } from "@/constants/queryKeys"
import { equipmentValidator } from "@/domain/validators/equipment.validator"
import { addToast, Button } from "@heroui/react"
import z from "zod"
import Icons from "@/components/icons"

const Title = () => {
	const { item } = useEquipmentStore(state => state)
	const tEquipment = useTranslations(langNamespace.equipment)

	const isEdit = item?.id && item?.id?.length > 0 && !item?.id?.includes("temp")

	const title = isEdit ? tEquipment("formTitleEdit") : tEquipment("formTitle")

	return <h2 className="text-xl font-semibold">{title}</h2>
}

export default function EquipmentFormHeader() {
	const t = useTranslations()
	const { update, closeModal } = useEquipmentStore.getState()
	const queryClient = useQueryClient()

	const mut = useMutation({
		mutationFn: (item: Equipment) => {
			if (item.id?.includes("temp")) {
				return equipmentConsumer.create(item)
			}
			return equipmentConsumer.update(item)
		},
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: [queryKeys.equipment],
			})
			closeModal()
		},
	})

	const onCloseForm = () => {
		update({ show: false })
	}

	const onSaveForm = () => {
		const body = useEquipmentStore.getState().item

		const validated = equipmentValidator.safeParse(body)

		if (!validated.success) {
			const errors = z.flattenError(validated.error).fieldErrors
			addToast({
				title: t("validationError"),
				color: "danger",
				timeout: 900,
			})
			update({ errors })
			return
		}

		update({ errors: {} })
		const id = body!.id ?? `temp-${Date.now()}`
		mut.mutate({ ...validated.data, id })
	}

	return (
		<div className="flex items-center justify-between mb-2">
			<div className="flex items-center gap-2">
				<Button
					isIconOnly
					variant="light"
					onPress={onCloseForm}
					disabled={mut.isPending}
				>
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
