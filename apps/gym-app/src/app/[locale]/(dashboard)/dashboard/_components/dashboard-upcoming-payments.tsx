"use client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"
import React from "react"
import { useDashboard } from "../_hook/use-dashboard"
import { AnimatePresence, motion } from "framer-motion"

const UpcomingPaymentCard = () => {
	const cardVariants = {
		hidden: { opacity: 0, y: 20 },
		visible: { opacity: 1, y: 0 },
	}
	return (
		<motion.div className="flex items-center gap-2 p-2" variants={cardVariants}>
			<div className="bg-blue-500/10 dark:bg-blue-500/20 w-fit p-3 rounded-lg text-blue-500 dark:text-blue-400 h-fit">
				<Icons.Misc.Card />
			</div>
			<div className="flex-1 flex items-center justify-between">
				<div>
					<h1 className="font-semibold dark:text-neutral-100">John Doe</h1>
					<p className="text-neutral-500 dark:text-neutral-400">Due Today</p>
				</div>
				<p className="font-bold dark:text-neutral-100">$100</p>
			</div>
		</motion.div>
	)
}

const Container = ({ children }: { children: React.ReactNode }) => {
	return (
		<div className="bg-neutral-100 dark:bg-neutral-800 flex-1 flex flex-col justify-center items-center text-neutral-500 dark:text-neutral-400 rounded-lg gap-2">
			{children}
		</div>
	)
}

const LoadingUpcomingPayments = () => {
	const t = useTranslations(langNamespace.dashboard)

	return (
		<Container>
			<Icons.Misc.Refresh className="size-32 rotate-180 animate-spin" />
			<p className="font-semibold">{t("loadingUpcomingPayments")}</p>
		</Container>
	)
}

const NoUpcomingPayments = () => {
	const t = useTranslations(langNamespace.dashboard)

	return (
		<Container>
			<Icons.Misc.NoData className="size-32" />
			<p className="font-semibold">{t("noUpcomingPayments")}</p>
		</Container>
	)
}

export default function DashboardUpcomingPayments() {
	const t = useTranslations(langNamespace.dashboard)
	const { upcomingPayments, QUpcomingPayments } = useDashboard()

	const isLoading = QUpcomingPayments.isLoading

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
				{t("upcomingPayments")}
			</h3>

			<AnimatePresence mode="wait">
				{isLoading && (
					<motion.div key="loading" className="flex-1 flex flex-col">
						<LoadingUpcomingPayments />
					</motion.div>
				)}
				{!isLoading && upcomingPayments.length === 0 && (
					<motion.div key="no-data" className="flex-1 flex flex-col">
						<NoUpcomingPayments />
					</motion.div>
				)}
				{!isLoading && upcomingPayments.length > 0 && (
					<motion.div
						className="flex-1 overflow-y-auto"
						key={"data"}
						initial="hidden"
						animate="visible"
						exit="hidden"
						variants={listContainerVariants}
					>
						{upcomingPayments.map((_, i) => (
							<UpcomingPaymentCard key={i} />
						))}
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	)
}
