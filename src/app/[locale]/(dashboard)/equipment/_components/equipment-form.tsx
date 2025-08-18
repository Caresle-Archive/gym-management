import React from "react"
import { motion } from "framer-motion"
import { appAnimations } from "@/constants/animations"
import { Button, Input } from "@heroui/react"
import Icons from "@/components/icons"
import { useTranslations } from "next-intl"
import { langNamespace } from "@/constants/langNamespace"
import { useEquipmentStore } from "../_states/equipment.state"

const FormHeader = () => {
	const t = useTranslations()
	const tEquipment = useTranslations(langNamespace.equipment)
	const { update } = useEquipmentStore.getState()

	const onCloseForm = () => {
		update({ show: false })
	}

	const onSaveForm = () => {
		update({ show: false })
	}

	return (
		<div className="flex items-center justify-between mb-2">
			<div className="flex items-center gap-2">
				<Button isIconOnly variant="light" onPress={onCloseForm}>
					<Icons.Actions.Close className="size-5" />
				</Button>
				<h2 className="text-xl font-semibold">{tEquipment("formTitle")}</h2>
			</div>
			<Button color="primary" variant="solid" onPress={onSaveForm}>
				{t("save")}
			</Button>
		</div>
	)
}

const FormContent = () => {
	const t = useTranslations(langNamespace.equipment)

	return (
		<form className="flex flex-col gap-2">
			<Input label={t("form.client")} startContent={<Icons.Misc.Users />} />
			<Input
				label={t("form.description")}
				startContent={<Icons.Misc.Description />}
			/>
			<Input label={t("form.amount")} startContent={<Icons.Misc.Dollar />} />
			<Input label={t("form.dueDate")} startContent={<Icons.Misc.Calendar />} />
			<Input
				label={t("form.status")}
				startContent={<Icons.Misc.HelpCircle />}
			/>
		</form>
	)
}

export default function EquipmentForm() {
	return (
		<motion.div
			className="w-1/2 p-4 border-l border-slate-300 bg-white"
			variants={appAnimations.general}
			initial="hidden"
			animate="visible"
			exit="exit"
		>
			<FormHeader />
			<FormContent />
		</motion.div>
	)
}
