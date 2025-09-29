"use client"
import { AnimatePresence } from "framer-motion"
import React from "react"
import { useSubscriptionsMembershipStore } from "../_states/subscriptions-membership.state"
import { useSubscriptionsStore } from "../_states/subscriptions.state"
import SubscriptionForm from "./subscription-form"
import SubscriptionMembershipForm from "./subscription-membership-form"

export default function SubscriptionFormSection() {
	const { show } = useSubscriptionsStore(state => state)
	const { show: showMembership } = useSubscriptionsMembershipStore(
		state => state,
	)
	return (
		<>
			<AnimatePresence>{show && <SubscriptionForm />}</AnimatePresence>
			<AnimatePresence>
				{showMembership && <SubscriptionMembershipForm />}
			</AnimatePresence>
		</>
	)
}
