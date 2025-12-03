"use client"

import Icons from "@/components/icons"
import { ClientFile } from "@/domain/entities/client"
import {
	Button,
	Dropdown,
	DropdownItem,
	DropdownMenu,
	DropdownTrigger,
} from "@heroui/react"
import { useTranslations } from "next-intl"
import { useClientFileDeleteStore } from "../../../_states/client-file-delete.state"

export default function FileItem({ file }: { file: ClientFile }) {
	const t = useTranslations()
	const { update: updateDelete } = useClientFileDeleteStore.getState()

	const onPressDelete = () => {
		updateDelete({ show: true, item: file })
	}

	return (
		<div className="border border-neutral-200 dark:border-neutral-700 rounded-lg p-2">
			<div className="flex items-center justify-between">
				<div className="flex items-center gap-2">
					<Button isIconOnly color="secondary" variant="flat">
						<Icons.Misc.File />
					</Button>
					<h2 className="font-semibold text-secondary-500 dark:text-secondary-400">
						{file.name}
					</h2>
				</div>
				<Dropdown>
					<DropdownTrigger>
						<Button isIconOnly variant="light">
							<Icons.Misc.Menu />
						</Button>
					</DropdownTrigger>
					<DropdownMenu aria-label="File menu">
						<DropdownItem
							key={"download"}
							color="primary"
							variant="flat"
							startContent={<Icons.Actions.Download />}
						>
							{t("download")}
						</DropdownItem>
						<DropdownItem
							onPress={onPressDelete}
							key={"delete"}
							color="danger"
							variant="flat"
							startContent={<Icons.Actions.Delete />}
						>
							{t("delete")}
						</DropdownItem>
					</DropdownMenu>
				</Dropdown>
			</div>
		</div>
	)
}
