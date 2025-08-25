import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"
import React from "react"

const UpcomingPaymentCard = () => {
	return (
		<div className="flex items-center gap-2 p-2">
			<div className="bg-blue-500/10 w-fit p-3 rounded-lg text-blue-500 h-fit">
				<Icons.Misc.Card />
			</div>
			<div className="flex-1 flex items-center justify-between">
				<div>
					<h1 className="font-semibold">John Doe</h1>
					<p className="text-slate-500">Due Today</p>
				</div>
				<p className="font-bold">$100</p>
			</div>
		</div>
	)
}

export default function DashboardUpcomingPayments() {
	const t = useTranslations(langNamespace.dashboard)
	return (
		<div className="bg-white w-full flex-col overflow-y-auto flex p-2 rounded-lg">
			<h3 className="font-semibold text-xl">{t("upcomingPayments")}</h3>
			<div className="flex-1 overflow-y-auto">
				{Array.from({ length: 10 }).map((_, i) => (
					<UpcomingPaymentCard key={i} />
				))}
			</div>
		</div>
	)
}
