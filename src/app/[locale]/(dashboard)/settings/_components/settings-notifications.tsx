import { langNamespace } from "@/constants/langNamespace"
import {
	Button,
	Card,
	CardBody,
	CardFooter,
	CardHeader,
	Divider,
	Switch,
} from "@heroui/react"
import { useTranslations } from "next-intl"
import React from "react"

const OptionCard = ({
	title,
	description,
}: {
	title: string
	description: string
}) => {
	return (
		<div className="flex items-center gap-2 justify-between">
			<div>
				<h2 className="font-semibold text-xl">{title}</h2>
				<p className="text-slate-500">{description}</p>
			</div>
			<Switch />
		</div>
	)
}

export default function SettingsNotifications() {
	const t = useTranslations(langNamespace.settings)
	return (
		<Card>
			<CardHeader className="flex flex-col items-start">
				<h3 className="font-semibold">{t("notificationsTitle")}</h3>
				<p className="text-slate-500">{t("notificationsDescription")}</p>
			</CardHeader>
			<CardBody>
				<OptionCard
					title={t("notifications.email")}
					description={t("notifications.emailDescription")}
				/>
				<Divider className="my-2" />
				<OptionCard
					title={t("notifications.push")}
					description={t("notifications.pushDescription")}
				/>
				<Divider className="my-2" />
				<OptionCard
					title={t("notifications.weeklyReport")}
					description={t("notifications.weeklyReportDescription")}
				/>
				<Divider className="my-2" />
				<OptionCard
					title={t("notifications.paymentAlerts")}
					description={t("notifications.paymentAlertsDescription")}
				/>
			</CardBody>
			<CardFooter>
				<Button color="primary">{t("savePreferences")}</Button>
			</CardFooter>
		</Card>
	)
}
