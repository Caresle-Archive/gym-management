"use client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { Button, Tooltip } from "@heroui/react"
import { useTranslations } from "next-intl"
import React from "react"
import { useEquipmentStore } from "../_states/equipment.state"
import { useEquipmentCategoryStore } from "../_states/equipment-category.state"
import { useAuth } from "@/providers/auth-provider"
import { PERMISSIONS } from "@/constants/permissions"

export default function EquipmentActions() {
	const { permissions } = useAuth()
	const t = useTranslations(langNamespace.equipment)
	const { openModal, closeModal } = useEquipmentStore.getState()
	const { openModal: openCategoryModal, closeModal: closeCategoryModal } =
		useEquipmentCategoryStore.getState()

	const canCreateCategory = permissions.includes(
		PERMISSIONS.CREATE_EQUIPMENT_CATEGORY.name,
	)
	const canCreateEquipment = permissions.includes(
		PERMISSIONS.CREATE_EQUIPMENT.name,
	)

	const onPressAddCategory = () => {
		closeModal()
		openCategoryModal()
	}

	const onPressAdd = () => {
		closeCategoryModal()
		openModal()
	}

	return (
		<div className="flex items-center gap-2">
			{canCreateCategory && (
				<Button
					color="secondary"
					variant="flat"
					onPress={() => onPressAddCategory()}
				>
					<Icons.Actions.Add />
					{t("addCategory")}
				</Button>
			)}
			{canCreateEquipment && (
				<Button color="primary" variant="flat" onPress={() => onPressAdd()}>
					<Icons.Actions.Add />
					{t("add")}
				</Button>
			)}
		</div>
	)
}
