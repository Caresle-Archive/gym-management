"use client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { Button } from "@heroui/react"
import { useTranslations } from "next-intl"
import React from "react"
import { useEquipmentStore } from "../_states/equipment.state"

export default function EquipmentActions() {
	const t = useTranslations(langNamespace.equipment)
	const { update } = useEquipmentStore.getState()

	return (
		<Button
			color="primary"
			variant="flat"
			onPress={() => update({ show: true })}
		>
			<Icons.Actions.Add />
			{t("add")}
		</Button>
	)
}
