"use client"

import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { Button } from "@heroui/react"
import { createColumnHelper } from "@tanstack/react-table"
import { useTranslations } from "next-intl"
import { useSubscriptionsStore } from "./_states/subscriptions.state"
import { useSubscriptionsDeleteStore } from "./_states/subscriptions-delete.state"

const columnHelper = createColumnHelper()

export const useColumnsSubscriptions = () => {
	const t = useTranslations(langNamespace.subscriptions)
	const { update: udpateEdit } = useSubscriptionsStore.getState()
	const { update: udpateDelete } = useSubscriptionsDeleteStore.getState()

	return [
		columnHelper.accessor("client", {
			header: () => <span>{t("table.client")}</span>,
			cell: info => info.getValue(),
		}),
		columnHelper.accessor("plan", {
			header: () => <span>{t("table.plan")}</span>,
			cell: info => info.getValue(),
		}),
		columnHelper.accessor("price", {
			header: () => <span>{t("table.price")}</span>,
			cell: info => info.getValue(),
		}),
		columnHelper.accessor("status", {
			header: () => <span>{t("table.status")}</span>,
			cell: info => info.getValue(),
		}),
		columnHelper.accessor("startDate", {
			header: () => <span>{t("table.startDate")}</span>,
			cell: info => info.getValue(),
		}),
		columnHelper.accessor("endDate", {
			header: () => <span>{t("table.endDate")}</span>,
			cell: info => info.getValue(),
		}),
		columnHelper.accessor("autoRenew", {
			header: () => <span>{t("table.autoRenew")}</span>,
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
