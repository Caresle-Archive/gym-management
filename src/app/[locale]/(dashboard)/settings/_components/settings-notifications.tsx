"use client"
import { settingsConsumer } from "@/application/services/settings.service"
import { langNamespace } from "@/constants/langNamespace"
import { queryKeys } from "@/constants/queryKeys"
import { SettingsNotifications as SettingsNotificationsEntity } from "@/domain/entities/settings"
import {
	Button,
	Card,
	CardBody,
	CardFooter,
	CardHeader,
	Divider,
	Switch,
} from "@heroui/react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useTranslations } from "next-intl"
import { useSettings } from "../_hooks/use-settings"

const OptionCard = ({
	title,
	description,
	value,
	onChange,
}: {
	title: string
	description: string
	value: boolean
	onChange: (value: boolean) => void
}) => {
	return (
		<div className="flex items-center gap-2 justify-between">
			<div>
				<h2 className="font-semibold text-xl">{title}</h2>
				<p className="text-slate-500">{description}</p>
			</div>
			<Switch isSelected={value} onChange={e => onChange(e.target.checked)} />
		</div>
	)
}

export default function SettingsNotifications() {
	const t = useTranslations(langNamespace.settings)
	const { settings } = useSettings()
	const queryClient = useQueryClient()

	const mut = useMutation({
		mutationFn: async (settingsNotifications: SettingsNotificationsEntity) => {
			return settingsConsumer.updateNotifications(settingsNotifications)
		},
	})

	const onChangeProperty = (key: string, value: boolean) => {
		if (!settings) return

		queryClient.setQueryData([queryKeys.settings], () => ({
			...settings,
			[key]: value,
		}))
	}

	const onSavePreferences = () => {
		if (!settings) return
		const {
			emailUpdates,
			pushNotifications,
			weeklyReport,
			paymentAlerts,
		}: SettingsNotificationsEntity = settings

		mut.mutate({
			emailUpdates,
			pushNotifications,
			weeklyReport,
			paymentAlerts,
		})
	}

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
					value={settings?.emailUpdates ?? false}
					onChange={value => onChangeProperty("emailUpdates", value)}
				/>
				<Divider className="my-2" />
				<OptionCard
					title={t("notifications.push")}
					description={t("notifications.pushDescription")}
					value={settings?.pushNotifications ?? false}
					onChange={value => onChangeProperty("pushNotifications", value)}
				/>
				<Divider className="my-2" />
				<OptionCard
					title={t("notifications.weeklyReport")}
					description={t("notifications.weeklyReportDescription")}
					value={settings?.weeklyReport ?? false}
					onChange={value => onChangeProperty("weeklyReport", value)}
				/>
				<Divider className="my-2" />
				<OptionCard
					title={t("notifications.paymentAlerts")}
					description={t("notifications.paymentAlertsDescription")}
					value={settings?.paymentAlerts ?? false}
					onChange={value => onChangeProperty("paymentAlerts", value)}
				/>
			</CardBody>
			<CardFooter>
				<Button
					color="primary"
					onPress={onSavePreferences}
					disabled={mut.isPending}
				>
					{t("savePreferences")}
				</Button>
			</CardFooter>
		</Card>
	)
}
