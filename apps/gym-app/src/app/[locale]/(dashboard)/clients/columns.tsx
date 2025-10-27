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
import { useAuth } from "@/providers/auth-provider"
import { PERMISSIONS } from "@/constants/permissions"
import { useSocket } from "@/hooks/use-socket"
import { SOCKET_EVENTS, SocketEventType } from "@/constants/socket-events"

const columnHelper = createColumnHelper()

export const useColumnsClient = () => {
	const t = useTranslations(langNamespace.clients)
	const { permissions } = useAuth()
	const { openModal: openEdit } = useClientStore.getState()
	const { update: updateDelete } = useClientDeleteStore.getState()
	const { openModal: openShow } = useClientShowStore.getState()

	const canEditClient = permissions.includes(PERMISSIONS.UPDATE_CLIENT.name)
	const canDeleteClient = permissions.includes(PERMISSIONS.DELETE_CLIENT.name)

	const { emit: emitLockResource } = useSocket({})

	const generalLogic = (client: Client, afterAction: Function) => {
		emitLockResource(SOCKET_EVENTS.CLIENTS.CLIENT_LOCK_RESOURCE, {
			data: client,
			eventName: SOCKET_EVENTS.CLIENTS.CLIENT_LOCK_RESOURCE,
			type: SocketEventType.OTHER,
		})
		afterAction()
	}

	return [
		columnHelper.accessor("name", {
			header: () => <span>{t("form.name")}</span>,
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
			cell: ({ row }) => {
				const client = row.original as Client

				return (
					<div className="flex items-center gap-2">
						<Button isIconOnly variant="flat" onPress={() => openShow(client)}>
							<Icons.Actions.Show />
						</Button>
						{canEditClient && (
							<Button
								isIconOnly
								variant="flat"
								color="secondary"
								onPress={() => generalLogic(client, () => openEdit(client))}
							>
								<Icons.Actions.Edit />
							</Button>
						)}
						{canDeleteClient && (
							<Button
								isIconOnly
								variant="flat"
								color="danger"
								onPress={() =>
									generalLogic(client, () =>
										updateDelete({ show: true, item: client }),
									)
								}
							>
								<Icons.Actions.Delete />
							</Button>
						)}
					</div>
				)
			},
		}),
	]
}
