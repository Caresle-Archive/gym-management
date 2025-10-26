"use client"

import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { Button, Chip } from "@heroui/react"
import { createColumnHelper } from "@tanstack/react-table"
import { useTranslations } from "next-intl"
import { useSubscriptionsStore } from "./_states/subscriptions.state"
import { useSubscriptionsDeleteStore } from "./_states/subscriptions-delete.state"
import { Subscription } from "@/domain/entities/subscription"
import moment from "moment"
import { useAuth } from "@/providers/auth-provider"
import { PERMISSIONS } from "@/constants/permissions"

const columnHelper = createColumnHelper()

export const useColumnsSubscriptions = () => {
	const t = useTranslations(langNamespace.subscriptions)
	const { permissions } = useAuth()
	const { openModal } = useSubscriptionsStore.getState()
	const { update: updateDelete } = useSubscriptionsDeleteStore.getState()

	const canEditSubscription = permissions.includes(
		PERMISSIONS.UPDATE_SUBSCRIPTIONS.name,
	)
	const canDeleteSubscription = permissions.includes(
		PERMISSIONS.DELETE_SUBSCRIPTIONS.name,
	)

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
			cell: info => `$ ${info.getValue()}`,
		}),
		columnHelper.accessor("status", {
			header: () => <span>{t("table.status")}</span>,
			cell: ({ row }) => {
				const original = row.original as Subscription

				return (
					<Chip
						className="capitalize"
						color={original.status === "active" ? "primary" : "danger"}
					>
						{original.status}
					</Chip>
				)
			},
		}),
		columnHelper.accessor("startDate", {
			header: () => <span>{t("table.startDate")}</span>,
			cell: ({ row }) => {
				const original = row.original as Subscription

				return moment.utc(original.startDate).format("YYYY-MM-DD")
			},
		}),
		columnHelper.accessor("endDate", {
			header: () => <span>{t("table.endDate")}</span>,
			cell: ({ row }) => {
				const original = row.original as Subscription

				return moment.utc(original.endDate).format("YYYY-MM-DD")
			},
		}),
		columnHelper.accessor("autoRenew", {
			header: () => <span>{t("table.autoRenew")}</span>,
			cell: ({ row }) => {
				const original = row.original as Subscription

				const text = original.autoRenew ? t("table.yes") : t("table.no")

				return (
					<Chip color={original.autoRenew ? "primary" : "default"}>{text}</Chip>
				)
			},
		}),
		columnHelper.accessor("actions", {
			header: "Actions",
			cell: ({ row }) => {
				const original = row.original as Subscription

				return (
					<div className="flex items-center gap-2">
						{canEditSubscription && (
							<Button
								isIconOnly
								variant="flat"
								color="secondary"
								onPress={() => openModal(original)}
							>
								<Icons.Actions.Edit />
							</Button>
						)}
						{canDeleteSubscription && (
							<Button
								isIconOnly
								variant="flat"
								color="danger"
								onPress={() => updateDelete({ show: true, item: original })}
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
