import { useQuery } from "@tanstack/react-query"
import EmptySubscriptionHistory from "./subscriptions/empty-subscription-history"
import { queryKeys } from "@/constants/queryKeys"
import { useClientShowStore } from "../../_states/client-show.state"
import { subscriptionHistoryConsumer } from "@/application/client/subscription-history.client"
import SubscriptionHistoryItem from "./subscriptions/subscription-history-item"

export default function SubscriptionHistoryForm() {
	const { item } = useClientShowStore(state => state)
	const QSubscriptions = useQuery({
		queryKey: [queryKeys.clientSubscriptions, { clientId: item?.id }],
		queryFn: () =>
			subscriptionHistoryConsumer.getHistoryByClientId(item?.id ?? ""),
		enabled: !!item?.id,
	})

	const subscriptions = QSubscriptions.data || []
	const isSubscriptionsEmpty = subscriptions.length === 0

	return (
		<div className="flex flex-1 overflow-y-auto flex-col h-full gap-2">
			{isSubscriptionsEmpty && <EmptySubscriptionHistory />}
			{!isSubscriptionsEmpty &&
				subscriptions.map((subscription, i) => (
					<SubscriptionHistoryItem key={i} subscription={subscription} />
				))}
		</div>
	)
}
