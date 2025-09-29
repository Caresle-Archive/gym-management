"use client"
import { AnimatePresence } from "framer-motion"
import React from "react"
import EquipmentForm from "./equipment-form"
import EquipmentCategoryForm from "./equipment-category-form"
import EquipmentMaitenanceForm from "./equipment-maintenance-form"
import { useEquipmentMaintenanceStore } from "../_states/equipment-maintenance.state"
import { useEquipmentCategoryStore } from "../_states/equipment-category.state"
import { useEquipmentStore } from "../_states/equipment.state"

export default function EquipmentFormSection() {
	const { show } = useEquipmentStore(state => state)
	const { show: showCategory } = useEquipmentCategoryStore(state => state)
	const { show: showMaintenance } = useEquipmentMaintenanceStore(state => state)

	return (
		<>
			<AnimatePresence>{show && <EquipmentForm />}</AnimatePresence>
			<AnimatePresence>
				{showCategory && <EquipmentCategoryForm />}
			</AnimatePresence>
			<AnimatePresence>
				{showMaintenance && <EquipmentMaitenanceForm />}
			</AnimatePresence>
		</>
	)
}
