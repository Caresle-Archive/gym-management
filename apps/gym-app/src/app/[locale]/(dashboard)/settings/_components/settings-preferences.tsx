"use client"
import Icons from "@/components/icons"
import { langNamespace, LANGUAGE_SUPPORT } from "@/constants/langNamespace"
import { queryKeys } from "@/constants/queryKeys"
import {
	Button,
	Card,
	CardBody,
	CardFooter,
	CardHeader,
	Input,
	Select,
	SelectItem,
} from "@heroui/react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useTranslations } from "next-intl"
import { useSettings } from "../_hooks/use-settings"
import { SettingsPreferences as SettingsPreferencesEntity } from "@/domain/entities/settings"
import { settingsConsumer } from "@/application/client/settings.client"
import {
	getLanguagePreference,
	saveLangaugePreference,
} from "@/helpers/langauge-handler"

export default function SettingsPreferences() {
	const t = useTranslations(langNamespace.settings)
	const queryClient = useQueryClient()
	const { settings } = useSettings()

	const mut = useMutation({
		mutationFn: async (settingsPreferences: SettingsPreferencesEntity) => {
			return settingsConsumer.updatePreferences(settingsPreferences)
		},
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: [queryKeys.settings],
			})
		},
	})

	const onChangeProperty = (key: string, value: string) => {
		if (!settings) return

		queryClient.setQueryData([queryKeys.settings], () => ({
			...settings,
			[key]: value,
		}))
	}

	const onSavePreferences = async () => {
		if (!settings) return

		const { timezone, currency, language }: SettingsPreferencesEntity = settings

		const currentLang = await getLanguagePreference()

		if (currentLang !== language) {
			await saveLangaugePreference(LANGUAGE_SUPPORT[language])
		}

		mut.mutate({
			timezone,
			currency,
			language,
		})
	}

	return (
		<Card>
			<CardHeader className="flex flex-col items-start">
				<h3 className="font-semibold">{t("systemPreferences")}</h3>
				<p className="text-slate-500">{t("systemPreferencesDescription")}</p>
			</CardHeader>
			<CardBody>
				<div className="grid grid-cols-2 gap-2">
					<Input label="Timezone" startContent={<Icons.Misc.Archive />} />
					<Select
						aria-label="Currency"
						label={t("currency.title")}
						startContent={<Icons.Misc.Dollar />}
						selectedKeys={[settings?.currency ?? "USD"]}
						onSelectionChange={e => {
							if (!e.currentKey) return
							onChangeProperty("currency", e.currentKey?.toString() ?? "")
						}}
					>
						<SelectItem key={"USD"}>{t("currency.usd")}</SelectItem>
						<SelectItem key={"MXN"}>{t("currency.mxn")}</SelectItem>
					</Select>
					<Select
						aria-label="Language"
						label={t("language.title")}
						startContent={<Icons.Misc.Books />}
						selectedKeys={[settings?.language ?? "en"]}
						onSelectionChange={e => {
							if (!e.currentKey) return
							onChangeProperty("language", e.currentKey?.toString() ?? "")
						}}
					>
						<SelectItem key={"en"}>{t("language.en")}</SelectItem>
						<SelectItem key={"es"}>{t("language.es")}</SelectItem>
					</Select>
				</div>
			</CardBody>
			<CardFooter>
				<Button color="primary" onPress={onSavePreferences}>
					{t("savePreferences")}
				</Button>
			</CardFooter>
		</Card>
	)
}
