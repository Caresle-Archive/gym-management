"use client"

import Icons from "@/components/icons"
import { appAnimations } from "@/constants/animations"
import { langNamespace } from "@/constants/langNamespace"
import {
	maintenanceIssueTypes,
	maintenancePriorities,
	maintenanceStatus,
} from "@/constants/maintenanceActions"
import { addToast, Button, Select, SelectItem, Textarea } from "@heroui/react"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { useState } from "react"
import { useMaintenanceMutation } from "../../_hooks/use-maintenance-mutation"
import {
	EquipmentHistory,
	EquipmentHistoryReportIssue,
} from "@/domain/entities/equipment"
import { useEquipmentMaintenanceStore } from "../../_states/equipment-maintenance.state"
import FileUploader from "@/components/shared/file-uploader"

const HeaderTitle = () => {
	const tEquipment = useTranslations(langNamespace.equipment)
	return (
		<div>
			<h2 className="font-semibold">{tEquipment("maintenance.issue.title")}</h2>
			<p className="text-sm text-slate-500">
				{tEquipment("maintenance.issue.description")}
			</p>
		</div>
	)
}

export default function MaintenanceIssueForm() {
	const t = useTranslations()
	const tEquipment = useTranslations(langNamespace.equipment)
	const [selectedType, setSelectedType] = useState("")
	const [selectedPriority, setSelectedPriority] = useState("")
	const [description, setDescription] = useState("")

	const mut = useMaintenanceMutation()

	const onSubmit = () => {
		const { item } = useEquipmentMaintenanceStore.getState()

		if (!item || selectedPriority.length <= 0 || selectedType.length <= 0) {
			addToast({
				color: "danger",
				title: t("validationError"),
			})
			return
		}

		const meta: EquipmentHistoryReportIssue = {
			type: maintenanceStatus.issue.key,
			priority: selectedPriority,
			issueType: selectedType,
			description: description || "No description provided",
		}

		const history: EquipmentHistory = {
			id: "0",
			equipmentId: `${item.id}`,
			equipmentName: item.name,
			status: item.status || "unknown",
			actionType: maintenanceStatus.issue.key,
			changeDescription: description || "No description provided",
			changeAt: null,
			meta,
		}

		mut.mutate(history)
	}

	const onDropFiles = (acceptedFiles: File[]) => {
		console.log("Uploaded files:", acceptedFiles)
	}

	return (
		<motion.div
			className="bg-white flex flex-1 overflow-y-auto flex-col gap-2"
			variants={appAnimations.general}
			initial="hidden"
			animate="visible"
			exit="exit"
		>
			<HeaderTitle />
			<div className="flex flex-col gap-2">
				<Select
					label={tEquipment("form.issuePriority")}
					startContent={<Icons.Misc.Component />}
					placeholder="Select issue priority"
					selectedKeys={[selectedPriority]}
					onSelectionChange={key => {
						setSelectedPriority(key.currentKey as string)
					}}
				>
					{Object.entries(maintenancePriorities).map(([key, value]) => (
						<SelectItem key={value.key} className="capitalize">
							{value.label}
						</SelectItem>
					))}
				</Select>
				<Select
					label={tEquipment("form.issueType")}
					startContent={<Icons.Misc.Component />}
					placeholder="Select issue type"
					selectedKeys={[selectedType]}
					onSelectionChange={key => {
						setSelectedType(key.currentKey as string)
					}}
				>
					{Object.entries(maintenanceIssueTypes).map(([key, value]) => (
						<SelectItem key={value.key} className="capitalize">
							{value.label}
						</SelectItem>
					))}
				</Select>
				<Textarea
					label={tEquipment("form.description")}
					placeholder={tEquipment("form.descriptionPlaceholder")}
					value={description}
					onChange={e => setDescription(e.target.value)}
				/>
				<FileUploader onDrop={onDropFiles} />
				<Button color="primary" onPress={onSubmit}>
					{t("save")}
				</Button>
			</div>
		</motion.div>
	)
}
