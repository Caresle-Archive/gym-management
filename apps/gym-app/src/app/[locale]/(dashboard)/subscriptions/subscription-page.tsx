"use client"
import GeneralDashboardLayout from "@/components/layout/general-dashboard-layout"
import GeneralHeaderSection from "@/components/shared/general-header-section"
import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"
import SubscriptionActions from "./_component/subscription-actions"
import SubscriptionList from "./_component/subscription-list"
import SubscriptionsTable from "./_component/subscriptions-table"
import SubscriptionDeleteModal from "./_component/_modal/subscription-delete-modal"
import SubscriptionFormSection from "./_component/subscription-form-section"
import MembershipDeleteModal from "./_component/_modal/membership-delete-modal"
import GeneralContentWrapper from "@/components/shared/general-content-wrapper"
import { SubscriptionsProvider } from "./_hooks/use-subscriptions"
import {
	SOCKET_EVENTS,
	SocketEventData,
	SocketEventType,
} from "@/constants/socket-events"
import { Subscription } from "@/domain/entities/subscription"
import { queryKeys } from "@/constants/queryKeys"
import { useSocket } from "@/hooks/use-socket"
import { useQueryClient } from "@tanstack/react-query"
import { Membership } from "@/domain/entities/membership"

export default function SubscriptionsPage() {
	const t = useTranslations(langNamespace.subscriptions)
	const queryClient = useQueryClient()

	useSocket({
		[SOCKET_EVENTS.SUBSCRIPTIONS.REFRESH_SUBSCRIPTIONS]: (
			data: SocketEventData<Subscription | null>,
		) => {
			if (!data) return

			const newSubscription = data.data
			if (!newSubscription) return

			const previousData = queryClient.getQueryData<Subscription[]>([
				queryKeys.subscriptions,
			])

			if (!previousData) return

			if (data.type === SocketEventType.ADD_OR_UPDATE) {
				queryClient.setQueryData(
					[queryKeys.subscriptions],
					[...previousData, newSubscription],
				)
			}

			if (data.type === SocketEventType.DELETE) {
				const filtered = previousData.filter(c => c.id !== newSubscription.id)
				queryClient.setQueryData([queryKeys.subscriptions], filtered)
			}
		},
	})

	useSocket({
		[SOCKET_EVENTS.PLANS.REFRESH_PLANS]: (
			data: SocketEventData<Membership | null>,
		) => {
			if (!data) return

			const newPlan = data.data
			if (!newPlan) return

			const previousData = queryClient.getQueryData<Membership[]>([
				queryKeys.memberships,
			])

			if (!previousData) return

			if (data.type === SocketEventType.ADD_OR_UPDATE) {
				queryClient.setQueryData(
					[queryKeys.memberships],
					[...previousData, newPlan],
				)
			}

			if (data.type === SocketEventType.DELETE) {
				const filtered = previousData.filter(c => c.id !== newPlan.id)
				queryClient.setQueryData([queryKeys.memberships], filtered)
			}
		},
	})

	return (
		<SubscriptionsProvider>
			<div className="flex h-full overflow-y-auto">
				<SubscriptionDeleteModal />
				<MembershipDeleteModal />

				<GeneralDashboardLayout>
					<GeneralHeaderSection
						title={t("title")}
						description={t("description")}
						actions={<SubscriptionActions />}
					/>
					<SubscriptionList />
					<GeneralContentWrapper>
						<SubscriptionsTable />
					</GeneralContentWrapper>
				</GeneralDashboardLayout>
				<SubscriptionFormSection />
			</div>
		</SubscriptionsProvider>
	)
}
