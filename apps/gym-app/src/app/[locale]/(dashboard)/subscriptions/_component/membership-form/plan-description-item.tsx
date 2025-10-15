import Icons from "@/components/icons"
import { MembershipDescription } from "@/domain/entities/membership"
import { Button, Tooltip } from "@heroui/react"
import React from "react"
import { useSubscriptionsMembershipStore } from "../../_states/subscriptions-membership.state"

export default function PlanDescriptionItem({
	description,
}: {
	description: MembershipDescription
}) {
	const { update } = useSubscriptionsMembershipStore.getState()

	const onDelete = () => {
		const { item } = useSubscriptionsMembershipStore.getState()
		if (!item) return

		const newDescriptions = (item.description || []).filter(
			desc => desc.text !== description.text,
		)

		update({
			item: {
				...item,
				description: newDescriptions,
			},
		})
	}

	return (
		<div className="flex items-center gap-2 justify-between bg-white rounded-lg px-2 py-1 select-none">
			<div>{description.text}</div>
			<Tooltip content="Delete description" color="danger">
				<Button isIconOnly color="danger" variant="light" onPress={onDelete}>
					<Icons.Actions.Delete />
				</Button>
			</Tooltip>
		</div>
	)
}
