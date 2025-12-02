"use client"
import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"
import React from "react"
import { useDashboard } from "../_hook/use-dashboard"
import { RecentActivity } from "@/domain/entities/recent-activity"
import Icons from "@/components/icons"
import { AnimatePresence, motion } from "framer-motion"

const RecentActivityCard = ({
	recentActivity,
}: {
	recentActivity: RecentActivity
}) => {
	return (
		<div className="flex items-center justify-between p-2">
			<div>
				<h1 className="font-semibold dark:text-neutral-100">
					{recentActivity.title}
				</h1>
				<p className="text-neutral-500 dark:text-neutral-400">
					{recentActivity.value}
				</p>
			</div>
		</div>
	)
}

const Container = ({ children }: { children: React.ReactNode }) => {
	return (
		<div className="bg-neutral-100 dark:bg-neutral-800 flex-1 flex flex-col justify-center items-center text-neutral-500 dark:text-neutral-400 rounded-lg gap-2">
			{children}
		</div>
	)
}

const LoadingRecentActivity = () => {
	const t = useTranslations(langNamespace.dashboard)

	return (
		<Container>
			<Icons.Misc.Refresh className="size-32 rotate-180 animate-spin" />
			<p className="font-semibold">{t("loadingRecentActivity")}</p>
		</Container>
	)
}

const NoRecentActivity = () => {
	const t = useTranslations(langNamespace.dashboard)

	return (
		<Container>
			<Icons.Misc.NoData className="size-32" />
			<p className="font-semibold">{t("noRecentActivity")}</p>
		</Container>
	)
}

export default function DashboardRecentActivity() {
	const t = useTranslations(langNamespace.dashboard)
	const { recentActivity, QRecentActivity } = useDashboard()
	const isLoading = QRecentActivity.isLoading

	const listContainerVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: {
				staggerChildren: 0.1,
			},
		},
	}

	return (
		<div className="bg-white dark:bg-neutral-800 w-full flex-col overflow-y-auto flex p-2 rounded-lg">
			<h3 className="font-semibold text-xl dark:text-neutral-100">
				{t("recentActivity")}
			</h3>
			<div className="flex-1 overflow-y-auto flex flex-col gap-2">
				<AnimatePresence mode="wait">
					{isLoading && (
						<motion.div key="loading" className="flex-1 flex flex-col">
							<LoadingRecentActivity />
						</motion.div>
					)}
					{!isLoading && recentActivity.length === 0 && (
						<motion.div key="no-data" className="flex-1 flex flex-col">
							<NoRecentActivity />
						</motion.div>
					)}
					{!isLoading && recentActivity.length > 0 && (
						<motion.div
							className="flex-1 overflow-y-auto"
							key={"data"}
							initial="hidden"
							animate="visible"
							exit="hidden"
							variants={listContainerVariants}
						>
							{recentActivity.map((recent, i) => (
								<RecentActivityCard key={i} recentActivity={recent} />
							))}
						</motion.div>
					)}
				</AnimatePresence>
			</div>
		</div>
	)
}
