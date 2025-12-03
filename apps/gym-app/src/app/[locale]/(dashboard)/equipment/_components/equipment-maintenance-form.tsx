import React, { useMemo } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { appAnimations } from "@/constants/animations"
import { Button, Card, CardBody } from "@heroui/react"
import Icons from "@/components/icons"
import { useTranslations } from "next-intl"
import { langNamespace } from "@/constants/langNamespace"
import { useEquipmentMaintenanceStore } from "../_states/equipment-maintenance.state"
import {
	MaintenanceProvider,
	MaintenanceView,
	useMaintenance,
} from "../_hooks/use-maintenance"
import MaintenanceScheduleForm from "./maintenance/maintenance-schedule-form"
import MaintenanceLogForm from "./maintenance/maintenance-log-form"
import MaintenanceHistoryForm from "./maintenance/maintenance-history-form"
import MaintenanceIssueForm from "./maintenance/maintenance-issue-form"

const FormHeader = () => {
	const t = useTranslations()
	const tEquipment = useTranslations(langNamespace.equipment)
	const { update } = useEquipmentMaintenanceStore.getState()
	const { setView, view, setEquipmentId } = useMaintenance()

	const onCloseForm = () => {
		if (view === MaintenanceView.history) {
			setEquipmentId("")
		}

		if (view !== MaintenanceView.none) {
			setView(MaintenanceView.none)
			return
		}

		update({ show: false })
	}

	const text = useMemo(() => {
		switch (view) {
			case MaintenanceView.schedule:
				return tEquipment("scheduleMaintenance")
			case MaintenanceView.log:
				return tEquipment("quickLog")
			case MaintenanceView.report:
				return tEquipment("reportIssue")
			case MaintenanceView.history:
				return tEquipment("viewHistory")
			default:
				return tEquipment("formTitleMaintenance")
		}
	}, [view])

	return (
		<div className="flex items-center justify-between mb-2">
			<div className="flex items-center gap-2">
				<Button isIconOnly variant="light" onPress={onCloseForm}>
					{view !== MaintenanceView.none && <Icons.Actions.Back />}
					{view === MaintenanceView.none && <Icons.Actions.Close />}
				</Button>
				<h2 className="text-xl font-semibold dark:text-neutral-100">{text}</h2>
			</div>
		</div>
	)
}

const CardMaintenanceItem = ({
	view,
	onChangeView,
	children,
	title,
	icon,
}: {
	view: MaintenanceView
	onChangeView: (view: MaintenanceView) => void
	children?: React.ReactNode
	icon?: React.ReactNode
	title: string
}) => {
	return (
		<Card
			shadow="none"
			className="border border-neutral-200 dark:border-neutral-700 transition-all hover:bg-blue-500 hover:text-white cursor-pointer dark:hover:bg-blue-600"
		>
			<CardBody
				className="flex items-center justify-center flex-col gap-2"
				onClick={() => onChangeView(view)}
			>
				{icon}
				<h2 className="text-xl font-semibold">{title}</h2>
				{children}
			</CardBody>
		</Card>
	)
}

const FormContent = () => {
	const t = useTranslations(langNamespace.equipment)
	const { view, setView, setEquipmentId } = useMaintenance()

	const onChangeView = (view: MaintenanceView) => {
		if (view === MaintenanceView.history) {
			const { item } = useEquipmentMaintenanceStore.getState()
			setEquipmentId(item?.id ?? "")
		}
		setView(view)
	}

	return (
		<AnimatePresence>
			{/* Sections */}
			{view === MaintenanceView.schedule && <MaintenanceScheduleForm />}
			{view === MaintenanceView.log && <MaintenanceLogForm />}
			{view === MaintenanceView.report && <MaintenanceIssueForm />}
			{view === MaintenanceView.history && <MaintenanceHistoryForm />}

			{/* Normal form */}
			{view === MaintenanceView.none && (
				<motion.div
					className="flex flex-col gap-2"
					variants={appAnimations.general}
					initial="hidden"
					animate="visible"
					exit="exit"
				>
					<CardMaintenanceItem
						onChangeView={onChangeView}
						view={MaintenanceView.schedule}
						title={t("scheduleMaintenance")}
						icon={<Icons.Misc.Calendar className="size-8" />}
					/>
					<CardMaintenanceItem
						onChangeView={onChangeView}
						view={MaintenanceView.log}
						title={t("quickLog")}
						icon={<Icons.Actions.Settings className="size-8" />}
					/>
					<CardMaintenanceItem
						onChangeView={onChangeView}
						view={MaintenanceView.report}
						title={t("reportIssue")}
						icon={<Icons.Misc.Warning className="size-8" />}
					/>
					<CardMaintenanceItem
						onChangeView={onChangeView}
						view={MaintenanceView.history}
						icon={<Icons.Actions.Search className="size-8" />}
						title={t("viewHistory")}
					/>
				</motion.div>
			)}
		</AnimatePresence>
	)
}

export default function EquipmentMaitenanceForm() {
	return (
		<motion.div
			className="w-1/2 p-4 border-l border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 flex flex-col overflow-y-auto"
			variants={appAnimations.general}
			initial="hidden"
			animate="visible"
			exit="exit"
		>
			<MaintenanceProvider>
				<FormHeader />
				<FormContent />
			</MaintenanceProvider>
		</motion.div>
	)
}
