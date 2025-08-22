import GeneralDashboardLayout from "@/components/layout/general-dashboard-layout"
import GeneralHeaderSection from "@/components/shared/general-header-section"
import NoDataFound from "@/components/shared/no-data-found"
import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"
import React from "react"
import SubscriptionActions from "./_component/subscription-actions"
import SubscriptionList from "./_component/subscription-list"
import SubscriptionsTable from "./_component/subscriptions-table"
import SubscriptionDeleteModal from "./_component/_modal/subscription-delete-modal"
import SubscriptionFormSection from "./_component/subscription-form-section"
import MembershipDeleteModal from "./_component/_modal/membership-delete-modal"

export default function SubscriptionsPage() {
	const t = useTranslations(langNamespace.subscriptions)

	return (
		<div className="flex h-full">
			<SubscriptionDeleteModal />
			<MembershipDeleteModal />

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
			<SubscriptionFormSection />
		</div>
	)
}
