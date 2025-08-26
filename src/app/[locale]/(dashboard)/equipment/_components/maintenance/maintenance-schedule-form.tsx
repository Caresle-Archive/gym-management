"use client"

import Icons from "@/components/icons"
import { appAnimations } from "@/constants/animations"
import { langNamespace } from "@/constants/langNamespace"
import { Button, Input, Textarea } from "@heroui/react"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"

export default function MaintenanceScheduleForm() {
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
				<Input
					label={tEquipment("form.startDate")}
					startContent={<Icons.Misc.Calendar />}
					type="date"
				/>
				<Textarea
					label={tEquipment("form.notes")}
					placeholder={tEquipment("form.notesDescription")}
				/>
				<Button color="primary">{t("save")}</Button>
			</div>
		</motion.div>
	)
}
