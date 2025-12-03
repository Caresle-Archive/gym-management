"use client"

import { useRouter } from "@/i18n/navigation"
import { Button } from "@heroui/react"
import { useTranslations } from "next-intl"

export default function Home() {
	const t = useTranslations()
	const router = useRouter()

	return (
		<div className="h-screen flex items-center flex-col gap-2 justify-center bg-gradient-to-br from-slate-50 to-blue-100 dark:from-neutral-900 dark:to-neutral-800">
			<h1 className="text-4xl font-bold dark:text-neutral-100">
				{t("appName")}
			</h1>
			<p className="text-neutral-500 dark:text-neutral-400 font-semibold">
				{t("appDescription")}
			</p>
			<Button color="primary" onPress={() => router.push("/dashboard")}>
				{t("getStarted")}
			</Button>
		</div>
	)
}
