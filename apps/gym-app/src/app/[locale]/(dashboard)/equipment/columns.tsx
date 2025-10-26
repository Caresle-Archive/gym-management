"use client"

import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { Button, Chip, Tooltip } from "@heroui/react"
import { createColumnHelper } from "@tanstack/react-table"
import { useTranslations } from "next-intl"
import { useEquipmentStore } from "./_states/equipment.state"
import { useEquipmentDeleteStore } from "./_states/equipment-delete.state"
import { Equipment } from "@/domain/entities/equipment"
import { useEquipmentMaintenanceStore } from "./_states/equipment-maintenance.state"
import { equipmentStatusItems } from "@/constants/equipmentStatus"
import { useAuth } from "@/providers/auth-provider"
import { PERMISSIONS } from "@/constants/permissions"

const columnHelper = createColumnHelper()

export const useColumnsEquipment = () => {
	const { permissions } = useAuth()
	const t = useTranslations(langNamespace.equipment)
	const { openModal: openEdit } = useEquipmentStore.getState()
	const { update: updateDelete } = useEquipmentDeleteStore.getState()
	const { update: updateMaintenance } = useEquipmentMaintenanceStore.getState()

	const canEditEquipment = permissions.includes(
		PERMISSIONS.UPDATE_EQUIPMENT.name,
	)
	const canDeleteEquipment = permissions.includes(
		PERMISSIONS.DELETE_EQUIPMENT.name,
	)
	const canEditEquipmentMaintenance = permissions.includes(
		PERMISSIONS.UPDATE_EQUIPMENT_MAINTENANCE.name,
	)

	return [
		columnHelper.accessor("name", {
			header: () => <span>{t("table.name")}</span>,
			cell: info => info.getValue(),
		}),
		columnHelper.accessor("category", {
			header: () => <span>{t("table.category")}</span>,
			cell: ({ row }) => {
				const original = row.original as Equipment
				if (!original.category?.name) return null

				return <Chip>{original.category?.name}</Chip>
			},
		}),
		columnHelper.accessor("location", {
			header: () => <span>{t("table.location")}</span>,
			cell: info => info.getValue(),
		}),
		columnHelper.accessor("status", {
			header: () => <span>{t("table.status")}</span>,
			cell: info => {
				const status = equipmentStatusItems[info.getValue()]

				if (!status) return null
				return <Chip>{status.label}</Chip>
			},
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
			cell: ({ row }) => {
				const equipment = row.original as Equipment

				return (
					<div className="flex items-center gap-2">
						{canEditEquipmentMaintenance && (
							<Tooltip content={t("tooltip.maintenance")}>
								<Button
									isIconOnly
									variant="flat"
									color="default"
									onPress={() =>
										updateMaintenance({ show: true, item: equipment })
									}
								>
									<Icons.Navbar.Settings />
								</Button>
							</Tooltip>
						)}
						{canEditEquipment && (
							<Tooltip content={t("tooltip.edit")} color="secondary">
								<Button
									isIconOnly
									variant="flat"
									color="secondary"
									onPress={() => openEdit(equipment)}
								>
									<Icons.Actions.Edit />
								</Button>
							</Tooltip>
						)}
						{canDeleteEquipment && (
							<Tooltip content={t("tooltip.delete")} color="danger">
								<Button
									isIconOnly
									variant="flat"
									color="danger"
									onPress={() => updateDelete({ show: true, item: equipment })}
								>
									<Icons.Actions.Delete />
								</Button>
							</Tooltip>
						)}
					</div>
				)
			},
		}),
	]
}
