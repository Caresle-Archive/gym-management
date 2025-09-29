"use client"

import { useRouter } from "@/i18n/navigation"
import { Button } from "@heroui/react"
import { useTranslations } from "next-intl"

export default function Home() {
	const t = useTranslations()
	const router = useRouter()

	return (
		<div className="h-screen flex items-center flex-col gap-2 justify-center bg-gradient-to-br from-slate-50 to-blue-100">
			<h1 className="text-4xl font-bold">{t("appName")}</h1>
			<p className="text-slate-500 font-semibold">{t("appDescription")}</p>
			<Button color="primary" onPress={() => router.push("/dashboard")}>
				{t("getStarted")}
			</Button>
		</div>
	)
}
