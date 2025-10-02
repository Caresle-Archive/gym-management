"use client"
import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { Client } from "@/domain/entities/client"
import { useClientDeleteStore } from "@/app/[locale]/(dashboard)/clients/_states/client-delete.state"
import { useClientStore } from "@/app/[locale]/(dashboard)/clients/_states/client.state"
import { Button, Chip } from "@heroui/react"
import { createColumnHelper } from "@tanstack/react-table"
import { useTranslations } from "next-intl"
import { useClientShowStore } from "./_states/client-show.state"

const columnHelper = createColumnHelper()

export const useColumnsClient = () => {
	const t = useTranslations(langNamespace.clients)
	const { openModal: openEdit } = useClientStore.getState()
	const { update: updateDelete } = useClientDeleteStore.getState()
	const { openModal: openShow } = useClientShowStore.getState()

	return [
		columnHelper.accessor("name", {
			header: () => <span>{t("form.name")}</span>,
			cell: info => info.getValue(),
		}),
		columnHelper.accessor("membership.name", {
			header: () => <span>{t("form.membership")}</span>,
			cell: ({ row }) => {
				const client = row.original as Client
				return <Chip>{client.membership?.name ?? "No Membership"}</Chip>
			},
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
			cell: ({ row }) => {
				const client = row.original as Client

				return (
					<div className="flex items-center gap-2">
						<Button isIconOnly variant="flat" onPress={() => openShow(client)}>
							<Icons.Actions.Show />
						</Button>
						<Button
							isIconOnly
							variant="flat"
							color="secondary"
							onPress={() => openEdit(client)}
						>
							<Icons.Actions.Edit />
						</Button>
						<Button
							isIconOnly
							variant="flat"
							color="danger"
							onPress={() => updateDelete({ show: true, item: client })}
						>
							<Icons.Actions.Delete />
						</Button>
					</div>
				)
			},
		}),
	]
}
