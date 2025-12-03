"use client"
import Icons from "@/components/icons"
import { queryKeys } from "@/constants/queryKeys"
import { EquipmentCategory } from "@/domain/entities/equipment"
import { Button, Input } from "@heroui/react"
import { useQuery } from "@tanstack/react-query"
import React, { useMemo, useState } from "react"
import { useEquipmentCategoryStore } from "../../_states/equipment-category.state"
import { useEquipmentCategoryDeleteStore } from "../../_states/equipment-category-delete.state"
import { equipmentCategoryConsumer } from "@/application/client/equipment-category.client"

const CategoryItem = ({ category }: { category: EquipmentCategory }) => {
	const { setItem } = useEquipmentCategoryStore.getState()
	const { update } = useEquipmentCategoryDeleteStore.getState()

	return (
		<div className="p-2 border border-neutral-200 dark:border-neutral-700 rounded-lg flex items-center justify-between">
			<div>{category.name}</div>
			<div className="flex items-center gap-2">
				<Button
					isIconOnly
					variant="flat"
					color="secondary"
					size="sm"
					onPress={() => setItem(category)}
				>
					<Icons.Actions.Edit />
				</Button>
				<Button
					isIconOnly
					variant="flat"
					color="danger"
					size="sm"
					onPress={() => update({ show: true, item: category })}
				>
					<Icons.Actions.Delete />
				</Button>
			</div>
		</div>
	)
}

export default function CategoryFormList() {
	const [search, setSearch] = useState("")
	const QCategories = useQuery({
		queryKey: [queryKeys.equipmentCategory],
		queryFn: () => equipmentCategoryConsumer.getAll(),
	})

	const data = useMemo(() => QCategories.data ?? [], [QCategories.data])
	const dataToDisplay = useMemo(() => {
		if (!search) return data
		return data.filter(item =>
			item.name.toLowerCase().includes(search.toLowerCase()),
		)
	}, [data, search])

	return (
		<div className="flex-1 flex overflow-y-auto flex-col gap-4">
			<div>
				<Input
					startContent={<Icons.Actions.Search />}
					placeholder="Search"
					value={search}
					onChange={e => setSearch(e.target.value)}
				/>
			</div>
			<div className="flex-1 overflow-y-auto flex flex-col gap-2">
				{dataToDisplay.map(item => (
					<CategoryItem key={item.id} category={item} />
				))}
			</div>
		</div>
	)
}
