import ClientSelector from "./client-selector"
import MembershipSelector from "./membership-selector"
import AmountSection from "./amount-section"

export default function InvoiceFormContent() {
	return (
		<div className="flex flex-col gap-4">
			<ClientSelector />
			<MembershipSelector />
			<AmountSection />
		</div>
	)
}
