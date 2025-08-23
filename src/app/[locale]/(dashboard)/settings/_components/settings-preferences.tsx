"use client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import {
	Button,
	Card,
	CardBody,
	CardFooter,
	CardHeader,
	Input,
} from "@heroui/react"
import { useTranslations } from "next-intl"
import React from "react"

export default function SettingsPreferences() {
	const t = useTranslations(langNamespace.settings)

	return (
		<Card>
			<CardHeader className="flex flex-col items-start">
				<h3 className="font-semibold">{t("systemPreferences")}</h3>
				<p className="text-slate-500">{t("systemPreferencesDescription")}</p>
			</CardHeader>
			<CardBody>
				<div className="grid grid-cols-2 gap-2">
					<Input label="Timezone" startContent={<Icons.Misc.Archive />} />
					<Input label="Currency" startContent={<Icons.Misc.Archive />} />
					<Input label="Language" startContent={<Icons.Misc.Archive />} />
				</div>
			</CardBody>
			<CardFooter>
				<Button color="primary">{t("savePreferences")}</Button>
			</CardFooter>
		</Card>
	)
}
