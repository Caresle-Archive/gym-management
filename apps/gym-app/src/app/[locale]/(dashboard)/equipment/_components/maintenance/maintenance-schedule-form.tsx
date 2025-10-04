"use client"

import Icons from "@/components/icons"
import { appAnimations } from "@/constants/animations"
import { langNamespace } from "@/constants/langNamespace"
import { addToast, Button, Input, Textarea } from "@heroui/react"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { useEquipmentMaintenanceStore } from "../../_states/equipment-maintenance.state"
import { useState } from "react"
import {
	EquipmentHistory,
	EquipmentHistorySchedule,
} from "@/domain/entities/equipment"
import { maintenanceStatus } from "@/constants/maintenanceActions"
import { useMutation } from "@tanstack/react-query"
import { equipmentHistoryConsumer } from "@/application/client/equipment-history.client"

const EquipmentTitle = () => {
	const { item } = useEquipmentMaintenanceStore(state => state)

	return <div className="p-2 rounded-lg font-semibold">{item?.name}</div>
}

export default function MaintenanceScheduleForm() {
	const t = useTranslations()
	const tEquipment = useTranslations(langNamespace.equipment)
	const { update } = useEquipmentMaintenanceStore.getState()
	const [startDate, setStartDate] = useState("")
	const [notes, setNotes] = useState("")

	const mut = useMutation({
		mutationFn: (history: EquipmentHistory) =>
			equipmentHistoryConsumer.createHistory(history),
		onSuccess: () => {
			update({ show: false, item: null })
		},
	})

	const onSubmit = () => {
		const { item } = useEquipmentMaintenanceStore.getState()
		if (startDate.trim()?.length <= 0 || !item) {
			addToast({
				title: "Validation error",
				color: "danger",
			})
			return
		}

		const meta: EquipmentHistorySchedule = {
			type: maintenanceStatus.scheduled.key,
			startDate: new Date(startDate),
			notes,
		}

		const history: EquipmentHistory = {
			id: "0",
			actionType: maintenanceStatus.scheduled.key,
			changeAt: null,
			changeDescription: notes || "Scheduled maintenance",
			equipmentId: `${item.id}`,
			equipmentName: `${item.name}`,
			status: item.status || "unknown",
			meta,
		}

		mut.mutate(history)
	}

	return (
		<motion.div
			className="bg-white flex flex-1 overflow-y-auto flex-col gap-2"
			variants={appAnimations.general}
			initial="hidden"
			animate="visible"
			exit="exit"
		>
			<EquipmentTitle />
			<div className="flex flex-col gap-2">
				<Input
					label={tEquipment("form.startDate")}
					startContent={<Icons.Misc.Calendar />}
					type="date"
					value={startDate}
					onChange={e => setStartDate(e.target.value)}
				/>
				<Textarea
					label={tEquipment("form.notes")}
					placeholder={tEquipment("form.notesDescription")}
					value={notes}
					onChange={e => setNotes(e.target.value)}
				/>
				<Button color="primary" onPress={onSubmit}>
					{t("save")}
				</Button>
			</div>
		</motion.div>
	)
}
