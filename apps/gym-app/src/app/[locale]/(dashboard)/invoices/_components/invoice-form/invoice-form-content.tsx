import ClientSelector from "./client-selector"
import AmountSection from "./amount-section"
import SubscriptionSelector from "./subscription-selector"

export default function InvoiceFormContent() {
	return (
		<div className="flex flex-col gap-4">
			<ClientSelector />
			<SubscriptionSelector />
			<AmountSection />
		</div>
	)
}
