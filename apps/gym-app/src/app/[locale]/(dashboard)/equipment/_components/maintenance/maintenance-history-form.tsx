"use client"

import Icons from "@/components/icons"
import { appAnimations } from "@/constants/animations"
import { Chip } from "@heroui/react"
import { motion } from "framer-motion"

const HistoryItem = () => {
	return (
		<div className="border px-3 py-2 border-slate-300 rounded-lg">
			<div className="flex items-center justify-between">
				<h1 className="font-bold">Equipment Name</h1>
				<Chip color="primary" size="sm">
					Completed
				</Chip>
			</div>
			<div className="text-slate-500">Routine inspection</div>
			<div className="flex items-center gap-2 my-1">
				<div className="flex items-center gap-2 text-slate-500 text-sm">
					<Icons.Misc.Calendar />
					<span>Nov 20, 2024</span>
				</div>
				<div className="flex items-center gap-2 text-slate-500 text-sm">
					<Icons.Misc.Clock />
					<span>2.5 hours</span>
				</div>
			</div>
			<p>
				Performed safety inspection and lubrication. All components functioning
				properly.
			</p>
		</div>
	)
}

export default function MaintenanceHistoryForm() {
	return (
		<motion.div
			className="bg-white flex flex-1 overflow-y-auto flex-col gap-2"
			variants={appAnimations.general}
			initial="hidden"
			animate="visible"
			exit="exit"
		>
			{Array.from({ length: 5 }).map((_, i) => (
				<HistoryItem key={i} />
			))}
		</motion.div>
	)
}
