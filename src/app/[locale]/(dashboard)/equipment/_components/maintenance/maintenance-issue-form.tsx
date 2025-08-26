"use client"

import Icons from "@/components/icons"
import { appAnimations } from "@/constants/animations"
import { langNamespace } from "@/constants/langNamespace"
import { Button, Select, SelectItem, Textarea } from "@heroui/react"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"

export default function MaintenanceIssueForm() {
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
			<div>
				<h2 className="font-semibold">Report Equipment Issue</h2>
				<p className="text-sm text-slate-500">
					Report a problem or safety concern with equipment.
				</p>
			</div>
			<div className="flex flex-col gap-2">
				<Select
					label={tEquipment("form.issuePriority")}
					startContent={<Icons.Misc.Component />}
					placeholder="Select issue priority"
				>
					<SelectItem key={1}>Option 1</SelectItem>
					<SelectItem key={2}>Option 2</SelectItem>
				</Select>
				<Select
					label={tEquipment("form.issueType")}
					startContent={<Icons.Misc.Component />}
					placeholder="Select issue type"
				>
					<SelectItem key={1}>Option 1</SelectItem>
					<SelectItem key={2}>Option 2</SelectItem>
				</Select>
				<Textarea
					label={tEquipment("form.description")}
					placeholder={tEquipment("form.descriptionPlaceholder")}
				/>
				<Button color="primary">{t("save")}</Button>
			</div>
		</motion.div>
	)
}
