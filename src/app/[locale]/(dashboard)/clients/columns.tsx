"use client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { useClientDeleteStore } from "@/states/client-delete.state"
import { useClientStore } from "@/states/client.state"
import { Button } from "@heroui/react"
import { createColumnHelper } from "@tanstack/react-table"
import { useTranslations } from "next-intl"

const columnHelper = createColumnHelper()

export const useColumnsClient = () => {
	const t = useTranslations(langNamespace.clients)
	const { update: udpateEdit } = useClientStore.getState()
	const { update: udpateDelete } = useClientDeleteStore.getState()

	return [
		columnHelper.accessor("name", {
			header: () => <span>{t("form.name")}</span>,
			cell: info => info.getValue(),
		}),
		columnHelper.accessor("membership", {
			header: () => <span>{t("form.membership")}</span>,
			cell: info => info.getValue(),
		}),
		columnHelper.accessor("status", {
			header: () => <span>{t("form.status")}</span>,
			cell: info => info.getValue(),
		}),
		columnHelper.accessor("join_date", {
			header: () => <span>{t("form.joinDate")}</span>,
			cell: info => info.getValue(),
		}),
		columnHelper.accessor("actions", {
			header: "Actions",
			cell: () => {
				return (
					<div className="flex items-center gap-2">
						<Button
							isIconOnly
							variant="flat"
							color="secondary"
							onPress={() => udpateEdit({ show: true })}
						>
							<Icons.Actions.Edit />
						</Button>
						<Button
							isIconOnly
							variant="flat"
							color="danger"
							onPress={() => udpateDelete({ show: true })}
						>
							<Icons.Actions.Delete />
						</Button>
					</div>
				)
			},
		}),
	]
}
