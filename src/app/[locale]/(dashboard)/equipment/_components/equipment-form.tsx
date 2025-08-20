import React, { useMemo } from "react"
import { motion } from "framer-motion"
import { appAnimations } from "@/constants/animations"
import {
	Autocomplete,
	AutocompleteItem,
	Button,
	Input,
	Select,
	SelectItem,
} from "@heroui/react"
import Icons from "@/components/icons"
import { useTranslations } from "next-intl"
import { langNamespace } from "@/constants/langNamespace"
import { useEquipmentStore } from "../_states/equipment.state"
import { useQuery } from "@tanstack/react-query"
import { queryKeys } from "@/constants/queryKeys"
import { equipmentCategoryConsumer } from "@/application/services/equipment-category.service"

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
	const QCategories = useQuery({
		queryKey: [queryKeys.equipmentCategory],
		queryFn: () => equipmentCategoryConsumer.getAll(),
	})

	const categories = useMemo(() => QCategories.data ?? [], [QCategories.data])

	return (
		<form className="flex flex-col gap-2">
			<Input
				label={t("form.name")}
				startContent={<Icons.Misc.Users />}
				placeholder="Leg Press Machine"
			/>
			<Autocomplete
				items={categories}
				aria-label="Category Selector"
				label={t("form.category")}
				startContent={<Icons.Misc.Order />}
			>
				{category => (
					<AutocompleteItem key={category.id}>{category.name}</AutocompleteItem>
				)}
			</Autocomplete>
			<Input
				label={t("form.location")}
				startContent={<Icons.Misc.Location />}
				placeholder="Main Floor"
			/>
			<Select label={t("form.status")} startContent={<Icons.Misc.HelpCircle />}>
				<SelectItem>Operational</SelectItem>
				<SelectItem>Under Maintenance</SelectItem>
				<SelectItem>Out of Service</SelectItem>
			</Select>
			<Select
				label={t("form.warrantyActive")}
				startContent={<Icons.Misc.HelpCircle />}
			>
				<SelectItem>Active</SelectItem>
				<SelectItem>Expired</SelectItem>
			</Select>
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
