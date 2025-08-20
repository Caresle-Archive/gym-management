"use client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { Button, Tooltip } from "@heroui/react"
import { useTranslations } from "next-intl"
import React from "react"
import { useEquipmentStore } from "../_states/equipment.state"
import { useEquipmentCategoryStore } from "../_states/equipment-category.state"

export default function EquipmentActions() {
	const t = useTranslations(langNamespace.equipment)
	const { update } = useEquipmentStore.getState()
	const { openModal: openCategoryModal } = useEquipmentCategoryStore.getState()

	return (
		<div className="flex items-center gap-2">
			<Button
				color="secondary"
				variant="flat"
				onPress={() => openCategoryModal()}
			>
				<Icons.Actions.Add />
				{t("addCategory")}
			</Button>
			<Button
				color="primary"
				variant="flat"
				onPress={() => update({ show: true })}
			>
				<Icons.Actions.Add />
				{t("add")}
			</Button>
		</div>
	)
}
