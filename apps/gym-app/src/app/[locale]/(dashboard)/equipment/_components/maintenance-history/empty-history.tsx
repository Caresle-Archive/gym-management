import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"
import React from "react"

export default function EmptyHistory() {
	const t = useTranslations(langNamespace.equipment)
	return (
		<div className="bg-slate-200 flex-1 flex flex-col items-center justify-center gap-2 rounded-lg text-slate-500">
			<Icons.Misc.NoData className="size-28" />
			<h2>{t("maintenance.history.empty")}</h2>
		</div>
	)
}
