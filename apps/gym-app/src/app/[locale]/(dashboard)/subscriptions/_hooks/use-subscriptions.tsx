"use client"

import { membershipConsumer } from "@/application/client/membership.client"
import { subscriptionConsumer } from "@/application/client/subscription.client"
import { queryKeys } from "@/constants/queryKeys"
import { Membership } from "@/domain/entities/membership"
import { Subscription } from "@/domain/entities/subscription"
import { useQuery, UseQueryResult } from "@tanstack/react-query"
import { createContext, useContext } from "react"

interface SubscriptionsContextProps {
	QSubscriptions: UseQueryResult<Subscription[], unknown>
	QMemberships: UseQueryResult<Membership[], unknown>
	subscriptions: Subscription[]
	memberships: Membership[]
	isSubscriptionsEmpty: boolean
	isMembershipsEmpty: boolean
}

const SubscriptionsContext = createContext<SubscriptionsContextProps>({
	QMemberships: {} as UseQueryResult<Membership[], unknown>,
	QSubscriptions: {} as UseQueryResult<Subscription[], unknown>,
	subscriptions: [],
	memberships: [],
	isSubscriptionsEmpty: true,
	isMembershipsEmpty: true,
})

export const useSubscriptions = () => useContext(SubscriptionsContext)

export const SubscriptionsProvider = ({
	children,
}: {
	children: React.ReactNode
}) => {
	const QMemberships = useQuery({
		queryKey: [queryKeys.memberships],
		queryFn: () => membershipConsumer.getAll(),
	})

	const QSubscriptions = useQuery({
		queryKey: [queryKeys.subscriptions],
		queryFn: () => subscriptionConsumer.getAll(),
	})

	const subscriptions = QSubscriptions.data || []
	const memberships = QMemberships.data || []

	const isMembershipsEmpty = memberships.length === 0
	const isSubscriptionsEmpty = subscriptions.length === 0

	const value: SubscriptionsContextProps = {
		QMemberships,
		QSubscriptions,
		subscriptions,
		memberships,
		isMembershipsEmpty,
		isSubscriptionsEmpty,
	}

	return <SubscriptionsContext value={value}>{children}</SubscriptionsContext>
}
