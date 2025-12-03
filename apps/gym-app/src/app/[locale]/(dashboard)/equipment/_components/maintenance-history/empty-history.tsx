import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"
import React from "react"

export default function EmptyHistory() {
	const t = useTranslations(langNamespace.equipment)
	return (
		<div className="bg-neutral-200 dark:bg-neutral-800 flex-1 flex flex-col items-center justify-center gap-2 rounded-lg text-neutral-500 dark:text-neutral-400">
			<Icons.Misc.NoData className="size-28" />
			<h2>{t("maintenance.history.empty")}</h2>
		</div>
	)
}
