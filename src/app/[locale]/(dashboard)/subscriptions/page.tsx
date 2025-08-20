"use client"
import GeneralDashboardLayout from "@/components/layout/general-dashboard-layout"
import GeneralHeaderSection from "@/components/shared/general-header-section"
import NoDataFound from "@/components/shared/no-data-found"
import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"
import React from "react"
import SubscriptionActions from "./_component/subscription-actions"
import SubscriptionList from "./_component/subscription-list"
import SubscriptionsTable from "./_component/subscriptions-table"
import { useSubscriptionsStore } from "./_states/subscriptions.state"
import SubscriptionForm from "./_component/subscription-form"
import { AnimatePresence } from "framer-motion"
import SubscriptionDeleteModal from "./_component/_modal/subscription-delete-modal"
import { useSubscriptionsMembershipStore } from "./_states/subscriptions-membership.state"
import SubscriptionMembershipForm from "./_component/subscription-membership-form"

export default function SubscriptionsPage() {
	const t = useTranslations(langNamespace.subscriptions)
	const { show } = useSubscriptionsStore(state => state)
	const { show: showMembership } = useSubscriptionsMembershipStore(
		state => state,
	)

	return (
		<div className="flex h-full">
			<SubscriptionDeleteModal />

			<GeneralDashboardLayout>
				<GeneralHeaderSection
					title={t("title")}
					description={t("description")}
					actions={<SubscriptionActions />}
				/>
				<SubscriptionList />
				<div className="bg-slate-100 flex-1 rounded-lg flex flex-col p-2">
					{/* <NoDataFound msg={t("noData")} /> */}
					<SubscriptionsTable />
				</div>
			</GeneralDashboardLayout>
			<AnimatePresence>{show && <SubscriptionForm />}</AnimatePresence>
			<AnimatePresence>
				{showMembership && <SubscriptionMembershipForm />}
			</AnimatePresence>
		</div>
	)
}
