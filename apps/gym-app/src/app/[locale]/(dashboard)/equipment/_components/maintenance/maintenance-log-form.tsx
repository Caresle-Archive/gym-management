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
	EquipmentFile,
	EquipmentHistory,
	EquipmentHistoryQuickLog,
} from "@/domain/entities/equipment"
import { useEquipmentMaintenanceStore } from "../../_states/equipment-maintenance.state"
import { useState } from "react"
import {
	equipmentFilesModules,
	maintenanceStatus,
	maintenanceWorkPerformed,
} from "@/constants/maintenanceActions"
import FileUploader from "@/components/shared/file-uploader"
import { equipmentHistoryConsumer } from "@/application/client/equipment-history.client"
import { useMutation } from "@tanstack/react-query"

const EquipmentTitle = () => {
	const { item } = useEquipmentMaintenanceStore(state => state)
	return <div className="font-semibold dark:text-neutral-100">{item?.name}</div>
}

export default function MaintenanceLogForm() {
	const t = useTranslations()
	const tEquipment = useTranslations(langNamespace.equipment)
	const [workPerformed, setWorkPerformed] = useState("")
	const [timeSpent, setTimeSpent] = useState("")
	const [notes, setNotes] = useState("")
	const [nextMaintenanceDue, setNextMaintenanceDue] = useState("")
	const [files, setFiles] = useState<File[]>([])
	const isFilesEmpty = files.length === 0

	const mut = useMaintenanceMutation()
	const mutFiles = useMutation({
		mutationFn: (data: EquipmentFile) =>
			equipmentHistoryConsumer.uploadImage(data),
	})

	const onSubmit = async () => {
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

		if (files.length > 0) {
			const fileToUpload = files[0]
			const file: EquipmentFile = {
				fileName: fileToUpload.name,
				fileType: fileToUpload.type,
				fileUrl: "creating",
				equipmentId: item.id,
				appModule: equipmentFilesModules.maintenanceQuickLogs,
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
