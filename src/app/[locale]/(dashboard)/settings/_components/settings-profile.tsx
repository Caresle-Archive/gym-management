"use client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import {
	Avatar,
	Button,
	Card,
	CardBody,
	CardFooter,
	CardHeader,
	Divider,
	Input,
} from "@heroui/react"
import { useTranslations } from "next-intl"
import React from "react"

export default function SettingsProfile() {
	const t = useTranslations(langNamespace.settings)

	return (
		<Card>
			<CardHeader className="flex flex-col items-start">
				<h3 className="font-semibold">{t("profile.title")}</h3>
				<p className="text-slate-500">{t("profile.description")}</p>
			</CardHeader>
			<CardBody>
				<div className="flex items-center gap-2">
					<Avatar showFallback size="lg" />
					<div>
						<Button variant="bordered">{t("profile.changePhoto")}</Button>
						<p className="text-slate-500 text-sm">JPG, GIF or PNG. 1MB max.</p>
					</div>
				</div>
				<Divider className="my-4" />
				<div className="grid grid-cols-2 gap-2">
					<Input label={"Name"} startContent={<Icons.Misc.Dollar />} />
					<Input label={"Email"} startContent={<Icons.Misc.Dollar />} />
					<Input label={"Phone"} startContent={<Icons.Misc.Dollar />} />
				</div>
			</CardBody>
			<CardFooter>
				<Button color="primary">{t("savePreferences")}</Button>
			</CardFooter>
		</Card>
	)
}
