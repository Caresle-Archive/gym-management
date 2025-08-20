"use client"

import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { Button, Chip } from "@heroui/react"
import { createColumnHelper } from "@tanstack/react-table"
import { useTranslations } from "next-intl"
import { useEquipmentStore } from "./_states/equipment.state"
import { useEquipmentDeleteStore } from "./_states/equipment-delete.state"
import { Equipment } from "@/domain/entities/equipment"

const columnHelper = createColumnHelper()

export const useColumnsEquipment = () => {
	const t = useTranslations(langNamespace.equipment)
	const { update: udpateEdit } = useEquipmentStore.getState()
	const { update: udpateDelete } = useEquipmentDeleteStore.getState()

	return [
		columnHelper.accessor("name", {
			header: () => <span>{t("table.name")}</span>,
			cell: info => info.getValue(),
		}),
		columnHelper.accessor("category", {
			header: () => <span>{t("table.category")}</span>,
			cell: ({ row }) => {
				const original = row.original as Equipment

				return <Chip>{original.category?.name}</Chip>
			},
		}),
		columnHelper.accessor("location", {
			header: () => <span>{t("table.location")}</span>,
			cell: info => info.getValue(),
		}),
		columnHelper.accessor("status", {
			header: () => <span>{t("table.status")}</span>,
			cell: info => info.getValue(),
		}),
		columnHelper.accessor("lastMaintenance", {
			header: () => <span>{t("table.lastMaintenance")}</span>,
			cell: info => info.getValue(),
		}),
		columnHelper.accessor("nextMaintenance", {
			header: () => <span>{t("table.nextMaintenance")}</span>,
			cell: info => info.getValue(),
		}),
		columnHelper.accessor("warrantyActive", {
			header: () => <span>{t("table.warrantyActive")}</span>,
			cell: ({ row }) => {
				const warrantyActive = (row.original as Equipment).warrantyActive

				return (
					<Chip color={warrantyActive ? "primary" : "danger"}>
						{warrantyActive ? t("table.active") : t("table.expired")}
					</Chip>
				)
			},
		}),
		columnHelper.accessor("actions", {
			header: "Actions",
			cell: () => {
				return (
					<div className="flex items-center gap-2">
						<Button isIconOnly variant="flat" color="default">
							<Icons.Navbar.Settings />
						</Button>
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
