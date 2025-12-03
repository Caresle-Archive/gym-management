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
	EquipmentFile,
	EquipmentHistory,
	EquipmentHistorySchedule,
} from "@/domain/entities/equipment"
import {
	equipmentFilesModules,
	maintenanceStatus,
} from "@/constants/maintenanceActions"
import { useMaintenanceMutation } from "../../_hooks/use-maintenance-mutation"
import FileUploader from "@/components/shared/file-uploader"
import { equipmentHistoryConsumer } from "@/application/client/equipment-history.client"
import { useMutation } from "@tanstack/react-query"

const EquipmentTitle = () => {
	const { item } = useEquipmentMaintenanceStore(state => state)

	return (
		<div className="p-2 rounded-lg font-semibold dark:text-neutral-100">
			{item?.name}
		</div>
	)
}

export default function MaintenanceScheduleForm() {
	const t = useTranslations()
	const tEquipment = useTranslations(langNamespace.equipment)
	const [startDate, setStartDate] = useState("")
	const [notes, setNotes] = useState("")
	const [files, setFiles] = useState<File[]>([])
	const isFilesEmpty = files.length === 0

	const mut = useMaintenanceMutation()
	const mutFiles = useMutation({
		mutationFn: (data: EquipmentFile) =>
			equipmentHistoryConsumer.uploadImage(data),
	})

	const onSubmit = async () => {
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

		if (files.length > 0) {
			const fileToUpload = files[0]
			const file: EquipmentFile = {
				fileName: fileToUpload.name,
				fileType: fileToUpload.type,
				fileUrl: "creating",
				equipmentId: item.id,
				appModule: equipmentFilesModules.maintenanceScheduled,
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
