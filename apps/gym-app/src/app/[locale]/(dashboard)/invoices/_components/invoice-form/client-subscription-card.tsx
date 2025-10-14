import Icons from "@/components/icons"
import { Subscription } from "@/domain/entities/subscription"
import { Card, CardBody, Chip } from "@heroui/react"

interface ClientSubscriptionCardProps {
	subscription: Subscription
	isSelected: boolean
	onSelect: (subscription: Subscription) => void
}

export default function ClientSubscriptionCard({
	subscription,
	isSelected,
	onSelect,
}: ClientSubscriptionCardProps) {
	const getStatusColor = (status: string) => {
		switch (status) {
			case "active":
				return "success"
			case "expired":
				return "danger"
			case "pending":
				return "warning"
			default:
				return "default"
		}
	}

	const formatDate = (date: Date | null) => {
		if (!date) return "No end date"
		return date.toLocaleDateString()
	}

	return (
		<Card
			isPressable
			isHoverable
			className={`cursor-pointer transition-all ${
				isSelected ? "ring-2 ring-primary bg-primary-50" : "hover:bg-gray-50"
			}`}
			onPress={() => onSelect(subscription)}
		>
			<CardBody className="p-3">
				<div className="flex items-center justify-between">
					<div className="flex items-center gap-3">
						<Icons.Misc.Card className="size-5 text-primary" />
						<div>
							<h4 className="font-medium">{subscription.planId}</h4>
							<p className="text-sm text-gray-500">
								${subscription.price}/month
							</p>
							<p className="text-xs text-gray-400">
								{formatDate(subscription.startDate)} -{" "}
								{formatDate(subscription.endDate)}
							</p>
						</div>
					</div>
					<div className="flex flex-col items-end gap-1">
						<Chip
							color={getStatusColor(subscription.status)}
							size="sm"
							variant="flat"
						>
							{subscription.status}
						</Chip>
						{subscription.autoRenew && (
							<Chip size="sm" variant="bordered">
								Auto-renew
							</Chip>
						)}
					</div>
				</div>
			</CardBody>
		</Card>
	)
}
