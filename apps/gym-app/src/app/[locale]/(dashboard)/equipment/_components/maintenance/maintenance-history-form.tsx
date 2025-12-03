"use client"

import { appAnimations } from "@/constants/animations"
import { motion } from "framer-motion"
import { useMaintenance } from "../../_hooks/use-maintenance"
import { useQuery } from "@tanstack/react-query"
import { queryKeys } from "@/constants/queryKeys"
import { useMemo } from "react"
import { EquipmentHistory } from "@/domain/entities/equipment"
import { equipmentHistoryConsumer } from "@/application/client/equipment-history.client"
import LoadingHistory from "../maintenance-history/loading-history"
import EmptyHistory from "../maintenance-history/empty-history"
import HistoryItem from "../maintenance-history/history-item"

export default function MaintenanceHistoryForm() {
	const { equipmentId } = useMaintenance()

	const QHistory = useQuery<EquipmentHistory[]>({
		queryKey: [queryKeys.maintenanceHistory, { equipmentId }],
		queryFn: async () => {
			return equipmentHistoryConsumer.getHistoryByEquipmentName(equipmentId)
		},
		enabled: !!equipmentId,
	})

	const history = useMemo(() => {
		return QHistory?.data || []
	}, [QHistory?.data, equipmentId])

	const isLoading = QHistory.isLoading

	return (
		<motion.div
			className="bg-white dark:bg-neutral-900 flex flex-1 overflow-y-auto flex-col gap-2"
			variants={appAnimations.general}
			initial="hidden"
			animate="visible"
			exit="exit"
		>
			{isLoading && <LoadingHistory />}
			{!isLoading && history.length === 0 && <EmptyHistory />}
			{!isLoading &&
				history.length > 0 &&
				history.map((item, i) => <HistoryItem key={i} history={item} />)}
		</motion.div>
	)
}
