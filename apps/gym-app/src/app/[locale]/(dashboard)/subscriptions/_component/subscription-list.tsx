"use client"
import Icons from "@/components/icons"
import { Membership } from "@/domain/entities/membership"
import { Button, Card, CardBody, CardHeader } from "@heroui/react"
import { useTranslations } from "next-intl"
import { useSubscriptionsMembershipStore } from "../_states/subscriptions-membership.state"
import { useMembershipDeleteStore } from "../_states/membership-delete.state"
import { useSubscriptions } from "../_hooks/use-subscriptions"
import { useAuth } from "@/providers/auth-provider"
import { PERMISSIONS } from "@/constants/permissions"

const MembershipCard = ({ membership }: { membership: Membership }) => {
	const { openModal } = useSubscriptionsMembershipStore.getState()
	const { update: updateDelete } = useMembershipDeleteStore.getState()
	const { permissions } = useAuth()

	const canEditPlan = permissions.includes(PERMISSIONS.UPDATE_MEMBERSHIP.name)
	const canDeletePlan = permissions.includes(PERMISSIONS.DELETE_MEMBERSHIP.name)
	const description = membership.description || []

	return (
		<Card className="dark:bg-neutral-800">
			<CardHeader className="flex flex-col items-center gap-2">
				<div className="flex w-full flex-col items-end">
					<div className="flex items-center gap-2">
						{canEditPlan && (
							<Button
								size="sm"
								isIconOnly
								variant="light"
								color="primary"
								onPress={() => openModal(membership)}
							>
								<Icons.Actions.Edit />
							</Button>
						)}
						{canDeletePlan && (
							<Button
								size="sm"
								isIconOnly
								variant="light"
								color="danger"
								onPress={() => updateDelete({ item: membership, show: true })}
							>
								<Icons.Actions.Delete />
							</Button>
						)}
					</div>
					<h3 className="font-semibold w-full text-center capitalize dark:text-neutral-100">
						{membership.name}
					</h3>
				</div>
				<h2 className="text-blue-500 dark:text-blue-400 font-bold text-2xl">
					$ {membership.price} {membership.currency}
				</h2>
				<p className="text-neutral-500 dark:text-neutral-400 text-sm">
					per 1 month
				</p>
			</CardHeader>
			<CardBody>
				<ul className="p-2 list-disc">
					{description.map((desc, idx) => (
						<li key={idx} className="list-item">
							{desc.text}
						</li>
					))}
				</ul>
			</CardBody>
		</Card>
	)
}

export default function SubscriptionList() {
	const t = useTranslations()
	const { memberships: originalMemberships } = useSubscriptions()

	const memberships = originalMemberships.slice(0, 3)

	return (
		<div className="flex flex-col gap-2 items-center">
			<div className="grid grid-cols-3 gap-2 w-full">
				{memberships.map(membership => (
					<MembershipCard key={membership.id} membership={membership} />
				))}
			</div>
			{memberships.length > 3 && (
				<Button className="w-fit" variant="bordered">
					{t("showAll")} {`(${memberships.length - 3})`}
				</Button>
			)}
		</div>
	)
}
