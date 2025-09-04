import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { queryKeys } from "@/constants/queryKeys"
import {
	Autocomplete,
	AutocompleteItem,
	Input,
	Select,
	SelectItem,
} from "@heroui/react"
import { useQuery } from "@tanstack/react-query"
import { useTranslations } from "next-intl"
import React, { useMemo } from "react"
import { useEquipmentStore } from "../../_states/equipment.state"
import { Equipment } from "@/domain/entities/equipment"
import { equipmentStatus } from "@/constants/equipmentStatus"
import { equipmentCategoryConsumer } from "@/application/client/equipment-category.client"

export default function EquipmentFormContent() {
	const t = useTranslations(langNamespace.equipment)
	const QCategories = useQuery({
		queryKey: [queryKeys.equipmentCategory],
		queryFn: () => equipmentCategoryConsumer.getAll(),
	})

	const categories = useMemo(() => QCategories.data ?? [], [QCategories.data])

	const { item, setItem, errors } = useEquipmentStore(state => state)
	const isInvalid = Object.keys(errors).length > 0

	return (
		<div className="flex flex-col gap-2">
			<Input
				isInvalid={isInvalid && !!errors.name?.length}
				errorMessage={errors.name?.[0]}
				label={t("form.name")}
				startContent={<Icons.Misc.Users />}
				placeholder="Leg Press Machine"
				value={item?.name ?? ""}
				onChange={e =>
					setItem({ ...(item as Equipment), name: e.target.value })
				}
			/>
			<Autocomplete
				errorMessage={errors.category?.[0]}
				isInvalid={isInvalid && !!errors.category?.length}
				isDisabled={categories.length === 0}
				items={categories}
				placeholder="Select a category"
				aria-label="Category Selector"
				label={t("form.category")}
				startContent={<Icons.Misc.Order />}
				selectedKey={item?.category?.id ?? ""}
				onSelectionChange={e => {
					setItem({
						...(item as Equipment),
						category: categories.find(item => item.id === e),
					})
				}}
			>
				{category => (
					<AutocompleteItem key={category.id}>{category.name}</AutocompleteItem>
				)}
			</Autocomplete>
			<Input
				isInvalid={isInvalid && !!errors.location?.length}
				errorMessage={errors.location?.[0]}
				label={t("form.location")}
				startContent={<Icons.Misc.Location />}
				placeholder="Main Floor"
				value={item?.location ?? ""}
				onChange={e =>
					setItem({ ...(item as Equipment), location: e.target.value })
				}
			/>
			<Select
				isInvalid={isInvalid && !!errors.status?.length}
				errorMessage={errors.status?.[0]}
				label={t("form.status")}
				placeholder="Select Status"
				startContent={<Icons.Misc.HelpCircle />}
				selectedKeys={[item?.status ?? ""]}
				onSelectionChange={e => {
					setItem({
						...(item as Equipment),
						status: e.currentKey,
					})
				}}
			>
				<SelectItem key={equipmentStatus.operational}>Operational</SelectItem>
				<SelectItem key={equipmentStatus.underMaintenance}>
					Under Maintenance
				</SelectItem>
				<SelectItem key={equipmentStatus.outOfService}>
					Out of Service
				</SelectItem>
			</Select>
			<Select
				isInvalid={isInvalid && !!errors.warrantyActive?.length}
				errorMessage={errors.warrantyActive?.[0]}
				selectedKeys={[item?.warrantyActive ? "active" : "expired"]}
				onSelectionChange={e => {
					setItem({
						...(item as Equipment),
						warrantyActive: e.currentKey === "active",
					})
				}}
				label={t("form.warrantyActive")}
				startContent={<Icons.Misc.HelpCircle />}
			>
				<SelectItem key={"active"}>{t("table.active")}</SelectItem>
				<SelectItem key={"expired"}>{t("table.expired")}</SelectItem>
			</Select>
		</div>
	)
}
