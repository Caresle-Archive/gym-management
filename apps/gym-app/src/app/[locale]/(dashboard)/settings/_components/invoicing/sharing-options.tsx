import { settingsConsumer } from "@/application/client/settings.client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { queryKeys } from "@/constants/queryKeys"
import { MediaShare } from "@/domain/entities/media-share"
import {
	Button,
	ButtonGroup,
	Dropdown,
	DropdownItem,
	DropdownMenu,
	DropdownTrigger,
} from "@heroui/react"
import { useMutation, useQuery } from "@tanstack/react-query"
import { useTranslations } from "next-intl"
import React from "react"
import { useSharingMediaStore } from "../../_states/sharing-media.state"

const SharingOption = ({
	option,
	onChange,
	icon,
}: {
	option: MediaShare
	icon: React.ReactNode
	onChange?: (option: MediaShare) => void
}) => {
	const t = useTranslations(langNamespace.settings)
	const { openModal } = useSharingMediaStore.getState()

	const onOpenSettings = () => {
		if (!option.enabled) return
		openModal(option)
	}

	const onChangeEnabled = (enabled: boolean) => {
		if (!onChange) return

		onChange({ ...option, enabled })
	}

	return (
		<ButtonGroup variant="flat">
			<Button
				startContent={icon}
				onPress={onOpenSettings}
				color={option.enabled ? "primary" : "default"}
			>
				{option.name}
			</Button>
			<Button
				onPress={onOpenSettings}
				startContent={<Icons.Actions.Settings />}
				isIconOnly
				isDisabled={!option.enabled}
				color={option.enabled ? "primary" : "default"}
			></Button>
			<Dropdown>
				<DropdownTrigger>
					<Button
						startContent={<Icons.Actions.DropdownOpen />}
						isIconOnly
						color={option.enabled ? "primary" : "default"}
					></Button>
				</DropdownTrigger>
				<DropdownMenu>
					<DropdownItem
						key={"enabled"}
						onPress={() => onChangeEnabled(!option.enabled)}
					>
						{option.enabled ? t("invoicing.disable") : t("invoicing.enable")}
					</DropdownItem>
				</DropdownMenu>
			</Dropdown>
		</ButtonGroup>
	)
}

const MediaIcons = {
	email: <Icons.Actions.Send />,
	whatsapp: <Icons.Misc.Phone />,
	telegram: <Icons.Actions.Send />,
}

export default function SharingOptions() {
	const QSharingMedia = useQuery({
		queryKey: [queryKeys.sharingMedia],
		queryFn: () => settingsConsumer.getSharingOptions(),
	})

	const sharingOptions = QSharingMedia.data || []
	const isEmpty = sharingOptions?.length === 0

	const mut = useMutation({
		mutationFn: (options: MediaShare[]) =>
			settingsConsumer.updateSharingOptions(options),
		onSuccess: () => {
			QSharingMedia.refetch()
		},
	})

	const onOptionChange = (option: MediaShare) => {
		const updatedOptions = sharingOptions.map(opt =>
			opt.id === option.id ? option : opt,
		)

		mut.mutate(updatedOptions)
	}

	if (isEmpty) return <></>

	return (
		<div className="p-2 flex items-center gap-4">
			{sharingOptions.map(option => (
				<SharingOption
					onChange={onOptionChange}
					option={option}
					key={option.id}
					icon={
						MediaIcons[option.name?.toLowerCase() as keyof typeof MediaIcons]
					}
				/>
			))}
		</div>
	)
}
