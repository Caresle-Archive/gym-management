"use client"

import Icons from "@/components/icons"
import { appAnimations } from "@/constants/animations"
import { langNamespace } from "@/constants/langNamespace"
import {
	equipmentFilesModules,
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
	EquipmentFile,
	EquipmentHistory,
	EquipmentHistoryReportIssue,
} from "@/domain/entities/equipment"
import { useEquipmentMaintenanceStore } from "../../_states/equipment-maintenance.state"
import FileUploader from "@/components/shared/file-uploader"
import { useMutation } from "@tanstack/react-query"
import { equipmentHistoryConsumer } from "@/application/client/equipment-history.client"

const HeaderTitle = () => {
	const tEquipment = useTranslations(langNamespace.equipment)
	return (
		<div>
			<h2 className="font-semibold dark:text-neutral-100">
				{tEquipment("maintenance.issue.title")}
			</h2>
			<p className="text-sm text-neutral-500 dark:text-neutral-400">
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
	const [files, setFiles] = useState<File[]>([])
	const isFilesEmpty = files.length === 0

	const mut = useMaintenanceMutation()
	const mutFiles = useMutation({
		mutationFn: (data: EquipmentFile) =>
			equipmentHistoryConsumer.uploadImage(data),
	})

	const onSubmit = async () => {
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

		if (files.length > 0) {
			const fileToUpload = files[0]
			const file: EquipmentFile = {
				fileName: fileToUpload.name,
				fileType: fileToUpload.type,
				fileUrl: "creating",
				equipmentId: item.id,
				appModule: equipmentFilesModules.maintenanceIssues,
				id: "0",
				uploadedAt: new Date(),
				file: fileToUpload,
			}
			await mutFiles.mutateAsync(file)
		}

		mut.mutate(history)
	}

	const onDropFiles = (acceptedFiles: File[]) => {
		setFiles(acceptedFiles)
	}

	const FileList = () => {
		const onRemoveFile = (index: number) => {
			setFiles(prevFiles => prevFiles.filter((_, i) => i !== index))
		}

		return (
			<div>
				{files.map((file, index) => (
					<div
						key={index}
						className="flex items-center justify-between border border-neutral-200 dark:border-neutral-700 p-2 rounded-lg"
					>
						{file.name}
						<Button
							isIconOnly
							color="danger"
							onPress={() => onRemoveFile(index)}
						>
							<Icons.Actions.Delete />
						</Button>
					</div>
				))}
			</div>
		)
	}

	return (
		<motion.div
			className="bg-white dark:bg-neutral-900 flex flex-1 overflow-y-auto flex-col gap-2"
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
				{isFilesEmpty && <FileUploader onDrop={onDropFiles} />}
				{!isFilesEmpty && <FileList />}
				<Button
					color="primary"
					onPress={onSubmit}
					isDisabled={mut.isPending || mutFiles.isPending}
				>
					{t("save")}
				</Button>
			</div>
		</motion.div>
	)
}
