"use client"

import Icons from "@/components/icons"
import { appAnimations } from "@/constants/animations"
import { langNamespace } from "@/constants/langNamespace"
import { Button, Input, Select, SelectItem, Textarea } from "@heroui/react"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"

export default function MaintenanceLogForm() {
	const t = useTranslations()
	const tEquipment = useTranslations(langNamespace.equipment)

	return (
		<motion.div
			className="bg-white flex flex-1 overflow-y-auto flex-col gap-2"
			variants={appAnimations.general}
			initial="hidden"
			animate="visible"
			exit="exit"
		>
			<div>Equipment Name</div>
			<div className="flex flex-col gap-2">
				<Select
					label={tEquipment("form.workPerformed")}
					startContent={<Icons.Misc.Component />}
					placeholder="Select a work performed"
				>
					<SelectItem key={1}>Option 1</SelectItem>
					<SelectItem key={2}>Option 2</SelectItem>
				</Select>
				<Input
					label={tEquipment("form.timeSpent")}
					type="number"
					startContent={<Icons.Misc.Clock />}
					placeholder="2.5"
				/>
				<Textarea
					label={tEquipment("form.notes")}
					placeholder={tEquipment("form.notesDescription")}
				/>
				<Input
					label={tEquipment("form.nextMaintenanceDue")}
					startContent={<Icons.Misc.Calendar />}
					type="date"
				/>
				<Button color="primary">{t("save")}</Button>
			</div>
		</motion.div>
	)
}
