import { Subscription } from "@/domain/entities/subscription"
import { useMemo } from "react"
import { useInvoiceStore } from "../../_states/invoice.state"
import { useTranslations } from "next-intl"
import { langNamespace } from "@/constants/langNamespace"
import { Input } from "@heroui/react"
import Icons from "@/components/icons"
import { motion, AnimatePresence } from "framer-motion"
import { appAnimations } from "@/constants/animations"
import { useQuery } from "@tanstack/react-query"
import { queryKeys } from "@/constants/queryKeys"
import { subscriptionConsumer } from "@/application/client/subscription.client"
import ClientSubscriptionCard from "./client-subscription-card"

const NotSubscriptionsFoundClient = () => {
	const t = useTranslations(langNamespace.invoices)

	return (
		<div className="bg-neutral-100 h-[300px] flex flex-col items-center justify-center gap-2 rounded-lg text-neutral-500">
			<Icons.Misc.Card className="size-28" />
			<h2>{t("noSubscriptionFoundForClient")}</h2>
		</div>
	)
}

const LoadingSubscriptions = () => {
	const t = useTranslations(langNamespace.invoices)

	return (
		<div className="bg-neutral-100 h-[300px] flex flex-col items-center justify-center gap-2 rounded-lg text-neutral-500">
			<Icons.Misc.Refresh className="size-28" />
			<h2>{t("loadingSubscriptions")}</h2>
		</div>
	)
}

export default function SubscriptionSelector() {
	const t = useTranslations(langNamespace.invoices)
	const { item, setItem } = useInvoiceStore(state => state)
	const isClientSelected = !!item?.clientId

	const QSubscriptions = useQuery({
		queryKey: [queryKeys.subscriptions, { clientId: item?.clientId }],
		queryFn: () => subscriptionConsumer.getAllByClientId(item?.clientId || ""),
		enabled: isClientSelected,
	})

	const subscriptions: Subscription[] = useMemo(
		() => QSubscriptions.data ?? [],
		[QSubscriptions],
	)

	const isLoading = QSubscriptions.isLoading || QSubscriptions.isFetching

	const handleSubscriptionSelect = (subscription: Subscription) => {
		setItem({
			subscriptionStartDate: subscription.startDate,
			subscriptionEndDate: subscription.endDate || undefined,
			amount: subscription.price,
			membership: subscription.planId,
		})
	}

	const isSubscriptionSelected = (subscription: Subscription) => {
		const startDateTime =
			(subscription.startDate && subscription.startDate.getTime?.()) || 0
		const endDateTime =
			(subscription.endDate && subscription.endDate.getTime?.()) || 0

		const isSelected =
			startDateTime === item?.subscriptionStartDate?.getTime() &&
			endDateTime === item?.subscriptionEndDate?.getTime()

		return isSelected
	}

	if (!isClientSelected) return <></>

	return (
		<AnimatePresence>
			{isClientSelected && (
				<motion.div
					className="flex flex-col gap-2 overflow-y-auto"
					variants={appAnimations.general}
					initial="hidden"
					animate="visible"
					exit="exit"
				>
					<label className="text-sm font-medium mb-2 block">
						{t("clientSubscriptions")}
					</label>
					<Input
						startContent={<Icons.Actions.Search />}
						placeholder="Search subscriptions..."
					/>
					{isLoading && <LoadingSubscriptions />}
					{!isLoading && subscriptions.length > 0 && (
						<div className="grid grid-cols-1 gap-2 overflow-y-auto p-2 max-h-[300px]">
							{subscriptions.map(subscription => (
								<ClientSubscriptionCard
									key={subscription.id}
									subscription={subscription}
									isSelected={isSubscriptionSelected(subscription)}
									onSelect={handleSubscriptionSelect}
								/>
							))}
						</div>
					)}
					{!isLoading && subscriptions.length === 0 && (
						<NotSubscriptionsFoundClient />
					)}
				</motion.div>
			)}
		</AnimatePresence>
	)
}
