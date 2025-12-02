import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { SubscriptionHistory } from "@/domain/entities/subscription"
import { Button, Chip } from "@heroui/react"
import moment from "moment"
import { useTranslations } from "next-intl"

export default function SubscriptionHistoryItem({
	subscription,
}: {
	subscription: SubscriptionHistory
}) {
	const t = useTranslations(langNamespace.clients)

	const subscriptionStamp = `${moment(
		subscription.subscriptionStartDate,
	).format("YYYY-MM-DD")} - ${
		moment(subscription.subscriptionEndDate).format("YYYY-MM-DD") ?? "Present"
	}`
	const pricing = `$ ${subscription.price.toFixed(2)} ${subscription.currency}`

	const ChipStatus = () => {
		return (
			<Chip
				className="capitalize my-1"
				color={
					subscription.subscriptionStatus === "active" ? "success" : "danger"
				}
				variant="flat"
			>
				{subscription.subscriptionStatus}
			</Chip>
		)
	}

	return (
		<div className="border border-neutral-200 dark:border-neutral-700 rounded-lg p-2">
			<div className="flex items-center justify-between border-b border-b-neutral-200 dark:border-b-neutral-700 pb-1">
				<div className="flex items-center gap-2">
					<Button isIconOnly color="success" variant="flat">
						<Icons.Misc.File />
					</Button>
					<h2 className="font-semibold text-success-500 dark:text-success-400 capitalize">
						{subscription.membership}
					</h2>
				</div>
			</div>

			<div className="flex items-center justify-between">
				<p className="font-semibold text-neutral-500 dark:text-neutral-400">
					{subscriptionStamp}
				</p>
				<ChipStatus />
			</div>
			<div className="flex items-center justify-between my-2">
				<div className="flex items-center">
					{t("subscriptions.paymentStatus")}:
					<Chip className="capitalize">{subscription.paymentStatus}</Chip>
				</div>
				<div className="flex items-center">
					{t("subscriptions.autoRenew")}:
					<Chip
						className="capitalize"
						color={subscription.autoRenew ? "success" : "default"}
						variant="flat"
					>
						{subscription.autoRenew ? "enabled" : "disabled"}
					</Chip>
				</div>
			</div>
			<p className="font-semibold text-end dark:text-neutral-100">{pricing}</p>
		</div>
	)
}
