"use client"

import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { Button } from "@heroui/react"
import { createColumnHelper } from "@tanstack/react-table"
import { useTranslations } from "next-intl"
import { useInvoiceStore } from "./_states/invoice.state"
import { useInvoiceDeleteStore } from "./_states/invoice-delete.state"
import { useAuth } from "@/providers/auth-provider"
import { PERMISSIONS } from "@/constants/permissions"
import { Invoice } from "@/domain/entities/invoice"

const columnHelper = createColumnHelper()

export const useColumnsInvoices = () => {
	const { permissions } = useAuth()
	const t = useTranslations(langNamespace.invoices)
	const { update: udpateEdit } = useInvoiceStore.getState()
	const { update: udpateDelete } = useInvoiceDeleteStore.getState()
	const canEditInvoice = permissions.includes(PERMISSIONS.UPDATE_INVOICE.name)
	const canDeleteInvoice = permissions.includes(PERMISSIONS.DELETE_INVOICE.name)

	return [
		columnHelper.accessor("id", {
			header: () => <span>{t("table.invoiceId")}</span>,
			cell: info => info.getValue(),
		}),
		columnHelper.accessor("client", {
			header: () => <span>{t("table.client")}</span>,
			cell: ({ row }) => {
				const invoice = row.original as Invoice

				return <div>{invoice.clientName ?? ""}</div>
			},
		}),
		columnHelper.accessor("description", {
			header: () => <span>{t("table.description")}</span>,
			cell: info => info.getValue(),
		}),
		columnHelper.accessor("amount", {
			header: () => <span>{t("table.amount")}</span>,
			cell: info => info.getValue(),
		}),
		columnHelper.accessor("status", {
			header: () => <span>{t("table.status")}</span>,
			cell: info => info.getValue(),
		}),
		columnHelper.accessor("issueDate", {
			header: () => <span>{t("table.issueDate")}</span>,
			cell: info => info.getValue(),
		}),
		columnHelper.accessor("dueDate", {
			header: () => <span>{t("table.dueDate")}</span>,
			cell: info => info.getValue(),
		}),
		columnHelper.accessor("actions", {
			header: "Actions",
			cell: () => {
				return (
					<div className="flex items-center gap-2">
						<Button isIconOnly variant="flat" color="default">
							<Icons.Actions.Show />
						</Button>
						<Button isIconOnly variant="flat" color="default">
							<Icons.Actions.Download />
						</Button>
						<Button isIconOnly variant="flat" color="default">
							<Icons.Actions.Send />
						</Button>
						{canEditInvoice && (
							<Button
								isIconOnly
								variant="flat"
								color="secondary"
								onPress={() => udpateEdit({ show: true })}
							>
								<Icons.Actions.Edit />
							</Button>
						)}
						{canDeleteInvoice && (
							<Button
								isIconOnly
								variant="flat"
								color="danger"
								onPress={() => udpateDelete({ show: true })}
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
