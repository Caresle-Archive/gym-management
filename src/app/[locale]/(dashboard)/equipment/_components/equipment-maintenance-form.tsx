import React from "react"
import { motion } from "framer-motion"
import { appAnimations } from "@/constants/animations"
import { Button, Card, CardBody } from "@heroui/react"
import Icons from "@/components/icons"
import { useTranslations } from "next-intl"
import { langNamespace } from "@/constants/langNamespace"
import { useEquipmentMaintenanceStore } from "../_states/equipment-maintenance.state"

const FormHeader = () => {
	const t = useTranslations()
	const tEquipment = useTranslations(langNamespace.equipment)
	const { update } = useEquipmentMaintenanceStore.getState()

	const onCloseForm = () => {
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
		</div>
	)
}

const CardMaintenanceItem = ({ children }: { children: React.ReactNode }) => {
	return (
		<Card
			shadow="none"
			className="border border-slate-200 transition-all hover:bg-blue-500 hover:text-white cursor-pointer"
		>
			<CardBody className="flex items-center justify-center flex-col gap-2">
				{children}
			</CardBody>
		</Card>
	)
}

const FormContent = () => {
	return (
		<div className="flex flex-col gap-2">
			<CardMaintenanceItem>
				<Icons.Misc.Calendar className="size-8" />
				<h2 className="text-xl font-semibold">Schedule Maintenance</h2>
			</CardMaintenanceItem>
			<CardMaintenanceItem>
				<Icons.Actions.Settings className="size-8" />
				<h2 className="text-xl font-semibold">Quick Log</h2>
			</CardMaintenanceItem>
			<CardMaintenanceItem>
				<Icons.Misc.Warning className="size-8" />
				<h2 className="text-xl font-semibold">Report Issue</h2>
			</CardMaintenanceItem>
			<CardMaintenanceItem>
				<Icons.Actions.Search className="size-8" />
				<h2 className="text-xl font-semibold">View History</h2>
			</CardMaintenanceItem>
		</div>
	)
}

export default function EquipmentMaitenanceForm() {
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
