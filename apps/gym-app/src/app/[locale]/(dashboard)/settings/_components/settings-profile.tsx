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
import { useSettings } from "../_hooks/use-settings"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { queryKeys } from "@/constants/queryKeys"
import { SettingsProfile as SettingsProfileEntity } from "@/domain/entities/settings"
import { settingsConsumer } from "@/application/client/settings.client"

export default function SettingsProfile() {
	const t = useTranslations(langNamespace.settings)
	const queryClient = useQueryClient()
	const { settings } = useSettings()

	const mut = useMutation({
		mutationFn: async (settingsProfile: SettingsProfileEntity) => {
			return settingsConsumer.updateProfile(settingsProfile)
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

	const onSavePreferences = () => {
		if (!settings) return
		const { name, email, phone }: SettingsProfileEntity = settings

		mut.mutate({
			name,
			email,
			phone,
		})
	}

	return (
		<Card className="dark:bg-neutral-800">
			<CardHeader className="flex flex-col items-start">
				<h3 className="font-semibold dark:text-neutral-100">
					{t("profile.title")}
				</h3>
				<p className="text-neutral-500 dark:text-neutral-400">
					{t("profile.description")}
				</p>
			</CardHeader>
			<CardBody>
				<div className="flex items-center gap-2">
					<Avatar showFallback size="lg" />
					<div>
						<Button variant="bordered">{t("profile.changePhoto")}</Button>
						<p className="text-neutral-500 dark:text-neutral-400 text-sm">
							JPG, GIF or PNG. 1MB max.
						</p>
					</div>
				</div>
				<Divider className="my-4" />
				<div className="grid grid-cols-2 gap-2">
					<Input
						label={"Name"}
						placeholder="John Doe"
						startContent={<Icons.Misc.User />}
						value={settings?.name ?? ""}
						onChange={e => onChangeProperty("name", e.target.value)}
					/>
					<Input
						label={"Email"}
						placeholder="test@example.com"
						startContent={<Icons.Misc.Inbox />}
						value={settings?.email ?? ""}
						onChange={e => onChangeProperty("email", e.target.value)}
					/>
					<Input
						label={"Phone"}
						placeholder="(555) 555-5555"
						startContent={<Icons.Misc.Phone />}
						value={settings?.phone ?? ""}
						onChange={e => onChangeProperty("phone", e.target.value)}
					/>
				</div>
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
