import React from "react"
import EquipmentCardSummary from "./equipment-card-summary"
import { useTranslations } from "next-intl"
import { langNamespace } from "@/constants/langNamespace"
import Icons from "@/components/icons"
import { useEquipment } from "../_hooks/use-equipment"

export default function EquipmentSummary() {
	const t = useTranslations(langNamespace.equipment)
	const { operational, underMaintenance, outOfService } = useEquipment()

	return (
		<div className="grid grid-cols-3 gap-2">
			<EquipmentCardSummary
				title={t("operational")}
				className="from-green-500 to-green-600 text-neutral-100 dark:from-green-600 dark:to-green-700"
			>
				<div className="justify-between flex items-center">
					<div className="text-2xl text-white font-bold">{operational}</div>
					<div className="p-2 bg-white/20 rounded-lg">
						<Icons.Misc.Security className="size-8" />
					</div>
				</div>
			</EquipmentCardSummary>
			<EquipmentCardSummary title={t("underMaintenance")}>
				<div className="justify-between flex items-center">
					<div className="text-2xl font-bold">{underMaintenance}</div>
					<div className="p-2 bg-amber-500/20 rounded-lg text-amber-500">
						<Icons.Misc.Calendar className="size-8" />
					</div>
				</div>
			</EquipmentCardSummary>
			<EquipmentCardSummary
				title={t("outOfService")}
				className="from-red-400 to-red-500 text-neutral-100 dark:from-red-500 dark:to-red-600"
			>
				<div className="justify-between flex items-center">
					<div className="text-2xl font-bold">{outOfService}</div>
					<div className="p-2 bg-white/20 rounded-lg text-white">
						<Icons.Misc.Warning className="size-8" />
					</div>
				</div>
			</EquipmentCardSummary>
		</div>
	)
}
