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
	const { setView, view } = useMaintenance()

	const onCloseForm = () => {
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
				<h2 className="text-xl font-semibold">{text}</h2>
			</div>
		</div>
	)
}

const CardMaintenanceItem = ({
	view,
	onChangeView,
	children,
}: {
	view: MaintenanceView
	onChangeView: (view: MaintenanceView) => void
	children: React.ReactNode
}) => {
	return (
		<Card
			shadow="none"
			className="border border-slate-200 transition-all hover:bg-blue-500 hover:text-white cursor-pointer"
		>
			<CardBody
				className="flex items-center justify-center flex-col gap-2"
				onClick={() => onChangeView(view)}
			>
				{children}
			</CardBody>
		</Card>
	)
}

const FormContent = () => {
	const t = useTranslations(langNamespace.equipment)
	const { view, setView } = useMaintenance()

	const onChangeView = (view: MaintenanceView) => {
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
					>
						<Icons.Misc.Calendar className="size-8" />
						<h2 className="text-xl font-semibold">
							{t("scheduleMaintenance")}
						</h2>
					</CardMaintenanceItem>
					<CardMaintenanceItem
						onChangeView={onChangeView}
						view={MaintenanceView.log}
					>
						<Icons.Actions.Settings className="size-8" />
						<h2 className="text-xl font-semibold">{t("quickLog")}</h2>
					</CardMaintenanceItem>
					<CardMaintenanceItem
						onChangeView={onChangeView}
						view={MaintenanceView.report}
					>
						<Icons.Misc.Warning className="size-8" />
						<h2 className="text-xl font-semibold">{t("reportIssue")}</h2>
					</CardMaintenanceItem>
					<CardMaintenanceItem
						onChangeView={onChangeView}
						view={MaintenanceView.history}
					>
						<Icons.Actions.Search className="size-8" />
						<h2 className="text-xl font-semibold">{t("viewHistory")}</h2>
					</CardMaintenanceItem>
				</motion.div>
			)}
		</AnimatePresence>
	)
}

export default function EquipmentMaitenanceForm() {
	return (
		<motion.div
			className="w-1/2 p-4 border-l border-slate-300 bg-white flex flex-col overflow-y-auto"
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
