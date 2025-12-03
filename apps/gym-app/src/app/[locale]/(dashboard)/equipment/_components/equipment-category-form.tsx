"use client"
import React from "react"
import { motion } from "framer-motion"
import { appAnimations } from "@/constants/animations"
import { Divider, Input } from "@heroui/react"
import Icons from "@/components/icons"
import { useTranslations } from "next-intl"
import { langNamespace } from "@/constants/langNamespace"
import { useEquipmentCategoryStore } from "../_states/equipment-category.state"
import CategoryFormHeader from "./category-form/category-form-header"
import CategoryFormList from "./category-form/category-form-list"

const FormContent = () => {
	const t = useTranslations(langNamespace.equipment)
	const { item, setItem, errors } = useEquipmentCategoryStore(state => state)
	const isInvalid = Object.keys(errors).length > 0

	return (
		<div className="flex flex-col gap-2">
			<Input
				errorMessage={errors.name?.[0]}
				value={item.name}
				onChange={e => setItem({ ...item, name: e.target.value })}
				label={t("formCategory.name")}
				placeholder={"Cardio"}
				startContent={<Icons.Misc.Users />}
				isInvalid={isInvalid}
			/>
		</div>
	)
}

export default function EquipmentCategoryForm() {
	return (
		<motion.div
			className="w-1/2 p-4 border-l border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 flex flex-col overflow-y-auto"
			variants={appAnimations.general}
			initial="hidden"
			animate="visible"
			exit="exit"
		>
			<CategoryFormHeader />
			<FormContent />
			<Divider className="my-4" />
			<CategoryFormList />
		</motion.div>
	)
}
