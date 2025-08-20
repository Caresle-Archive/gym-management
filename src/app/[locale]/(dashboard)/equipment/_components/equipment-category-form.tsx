"use client"
import React from "react"
import { motion } from "framer-motion"
import { appAnimations } from "@/constants/animations"
import { addToast, Button, Input } from "@heroui/react"
import Icons from "@/components/icons"
import { useTranslations } from "next-intl"
import { langNamespace } from "@/constants/langNamespace"
import { useEquipmentCategoryStore } from "../_states/equipment-category.state"
import { equipmentCategoryValidator } from "@/domain/validators/equipment.validator"
import z from "zod"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { EquipmentCategory } from "@/domain/entities/equipment"
import { equipmentCategoryConsumer } from "@/application/services/equipment-category.service"
import { queryKeys } from "@/constants/queryKeys"

const FormHeader = () => {
	const t = useTranslations()
	const tEquipment = useTranslations(langNamespace.equipment)
	const queryClient = useQueryClient()
	const { closeModal, update } = useEquipmentCategoryStore.getState()

	const mut = useMutation({
		mutationFn: async (item: EquipmentCategory) =>
			equipmentCategoryConsumer.create(item),
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: [queryKeys.equipmentCategory],
			})
			closeModal()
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
				<h2 className="text-xl font-semibold">
					{tEquipment("formCategoryTitle")}
				</h2>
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

const FormContent = () => {
	const t = useTranslations(langNamespace.equipment)
	const { item, setItem, errors } = useEquipmentCategoryStore(state => state)
	const isInvalid = Object.keys(errors).length > 0

	return (
		<form className="flex flex-col gap-2">
			<Input
				errorMessage={errors.name?.[0]}
				value={item.name}
				onChange={e => setItem({ ...item, name: e.target.value })}
				label={t("formCategory.name")}
				placeholder={"Cardio"}
				startContent={<Icons.Misc.Users />}
				isInvalid={isInvalid}
			/>
		</form>
	)
}

export default function EquipmentCategoryForm() {
	return (
		<motion.div
			className="w-1/2 p-4 border-l border-slate-300 bg-white"
			variants={appAnimations.general}
			initial="hidden"
			animate="visible"
			exit="exit"
		>
			<FormHeader />
			<FormContent />
		</motion.div>
	)
}
