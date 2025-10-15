"use client"
import Icons from "@/components/icons"
import { queryKeys } from "@/constants/queryKeys"
import { Membership } from "@/domain/entities/membership"
import { Button, Card, CardBody, CardHeader } from "@heroui/react"
import { useQuery } from "@tanstack/react-query"
import { useTranslations } from "next-intl"
import React, { useMemo } from "react"
import { useSubscriptionsMembershipStore } from "../_states/subscriptions-membership.state"
import { useMembershipDeleteStore } from "../_states/membership-delete.state"
import { membershipConsumer } from "@/application/client/membership.client"

const MembershipCard = ({ membership }: { membership: Membership }) => {
	const { openModal } = useSubscriptionsMembershipStore.getState()
	const { update: updateDelete } = useMembershipDeleteStore.getState()

	const description = membership.description || []

	return (
		<Card>
			<CardHeader className="flex flex-col items-center gap-2">
				<div className="flex w-full flex-col items-end">
					<div className="flex items-center gap-2">
						<Button
							size="sm"
							isIconOnly
							variant="light"
							color="primary"
							onPress={() => openModal(membership)}
						>
							<Icons.Actions.Edit />
						</Button>
						<Button
							size="sm"
							isIconOnly
							variant="light"
							color="danger"
							onPress={() => updateDelete({ item: membership, show: true })}
						>
							<Icons.Actions.Delete />
						</Button>
					</div>
					<h3 className="font-semibold w-full text-center capitalize">
						{membership.name}
					</h3>
				</div>
				<h2 className="text-blue-500 font-bold text-2xl">
					$ {membership.price}
				</h2>
				<p className="text-slate-500 text-sm">per 1 month</p>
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
	const QMemberships = useQuery({
		queryKey: [queryKeys.memberships],
		queryFn: () => membershipConsumer.getAll(),
	})

	const data = useMemo(() => QMemberships.data ?? [], [QMemberships.data])
	const memberships = data.slice(0, 3)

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
