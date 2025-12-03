import Icons from "@/components/icons"
import { Button, Input } from "@heroui/react"
import React, { useState } from "react"
import PlanDescriptionItem from "./plan-description-item"
import { useSubscriptionsMembershipStore } from "../../_states/subscriptions-membership.state"
import { useTranslations } from "next-intl"
import { langNamespace } from "@/constants/langNamespace"
import { Membership } from "@/domain/entities/membership"

const NoDescriptionProvided = () => {
	const t = useTranslations(langNamespace.subscriptions)

	return (
		<div className="text-neutral-500 dark:text-neutral-400 flex-1 flex-col flex items-center justify-center gap-1">
			<Icons.Misc.HelpCircle className="size-28" />
			<div className="font-semibold">{t("noDescriptionAdded")}</div>
		</div>
	)
}

const AddDescriptionItem = () => {
	const t = useTranslations(langNamespace.subscriptions)
	const { item, update } = useSubscriptionsMembershipStore(state => state)
	const [text, setText] = useState("")

	const onAdd = () => {
		setText("")
		update({
			item: {
				...(item as Membership),
				description: [...(item?.description || []), { text }],
			},
		})
	}

	return (
		<div className="flex items-center gap-2">
			<Input
				placeholder={t("planDescription")}
				value={text ?? ""}
				onChange={e => setText(e.target.value)}
				onKeyDown={e => {
					if (e.key !== "Enter") return
					onAdd()
				}}
			/>
			<Button isIconOnly variant="flat" color="primary" onPress={onAdd}>
				<Icons.Actions.Add />
			</Button>
		</div>
	)
}

export default function PlanDescriptionSection() {
	const t = useTranslations(langNamespace.subscriptions)
	const { item } = useSubscriptionsMembershipStore(state => state)

	const description = item?.description || []
	const isDescriptionEmpty = description.length <= 0

	return (
		<div className="flex-1 overflow-y-auto flex flex-col gap-2">
			<h2 className="font-semibold dark:text-neutral-100">
				{t("planDescription")}
			</h2>
			<AddDescriptionItem />
			<div className="bg-neutral-100 dark:bg-neutral-800 rounded-lg flex flex-1 flex-col p-2 overflow-y-auto gap-2">
				{!isDescriptionEmpty &&
					description.map((value, i) => (
						<PlanDescriptionItem key={i} description={value} />
					))}
				{isDescriptionEmpty && <NoDescriptionProvided />}
			</div>
		</div>
	)
}
