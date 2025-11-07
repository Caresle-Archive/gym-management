"use client"

import Icons from "@/components/icons"
import { appAnimations } from "@/constants/animations"
import { langNamespace } from "@/constants/langNamespace"
import {
	addToast,
	Button,
	Input,
	Select,
	SelectItem,
	Textarea,
} from "@heroui/react"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { useMaintenanceMutation } from "../../_hooks/use-maintenance-mutation"
import {
	EquipmentHistory,
	EquipmentHistoryQuickLog,
} from "@/domain/entities/equipment"
import { useEquipmentMaintenanceStore } from "../../_states/equipment-maintenance.state"
import { useState } from "react"
import {
	maintenanceStatus,
	maintenanceWorkPerformed,
} from "@/constants/maintenanceActions"
import FileUploader from "@/components/shared/file-uploader"

const EquipmentTitle = () => {
	const { item } = useEquipmentMaintenanceStore(state => state)
	return <div className="font-semibold">{item?.name}</div>
}

export default function MaintenanceLogForm() {
	const t = useTranslations()
	const tEquipment = useTranslations(langNamespace.equipment)
	const [workPerformed, setWorkPerformed] = useState("")
	const [timeSpent, setTimeSpent] = useState("")
	const [notes, setNotes] = useState("")
	const [nextMaintenanceDue, setNextMaintenanceDue] = useState("")

	const mut = useMaintenanceMutation()

	const onSubmit = () => {
		const { item } = useEquipmentMaintenanceStore.getState()

		if (
			!item ||
			workPerformed.trim().length <= 0 ||
			timeSpent.trim().length <= 0
		) {
			addToast({
				color: "danger",
				title: t("validationError"),
			})
			return
		}

		const meta: EquipmentHistoryQuickLog = {
			type: maintenanceStatus.quickLog.key,
			workPerformed,
			timeSpent: +timeSpent,
			notes,
			nextMaintenanceDue: nextMaintenanceDue
				? new Date(nextMaintenanceDue)
				: null,
		}

		const history: EquipmentHistory = {
			id: "0",
			equipmentId: item.id,
			equipmentName: item.name,
			status: item.status || "unknown",
			actionType: maintenanceStatus.quickLog.key,
			changeDescription: notes || "No description provided",
			changeAt: null,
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
				<Select
					label={tEquipment("form.workPerformed")}
					startContent={<Icons.Misc.Component />}
					placeholder="Select a work performed"
					selectedKeys={[workPerformed]}
					onSelectionChange={key => setWorkPerformed(key.currentKey ?? "")}
				>
					{Object.entries(maintenanceWorkPerformed).map(([key, value]) => (
						<SelectItem key={value.key} className="capitalize">
							{value.label}
						</SelectItem>
					))}
				</Select>
				<Input
					label={tEquipment("form.timeSpent")}
					type="number"
					startContent={<Icons.Misc.Clock />}
					placeholder="2.5"
					value={timeSpent}
					onChange={e => setTimeSpent(e.target.value)}
				/>
				<Textarea
					label={tEquipment("form.notes")}
					placeholder={tEquipment("form.notesDescription")}
					value={notes}
					onChange={e => setNotes(e.target.value)}
				/>
				<Input
					label={tEquipment("form.nextMaintenanceDue")}
					startContent={<Icons.Misc.Calendar />}
					type="date"
					value={nextMaintenanceDue}
					onChange={e => setNextMaintenanceDue(e.target.value)}
				/>
				<FileUploader
					onDrop={acceptedFiles => {
						console.log("Uploaded files:", acceptedFiles)
					}}
				/>
				<Button color="primary" onPress={onSubmit}>
					{t("save")}
				</Button>
			</div>
		</motion.div>
	)
}
