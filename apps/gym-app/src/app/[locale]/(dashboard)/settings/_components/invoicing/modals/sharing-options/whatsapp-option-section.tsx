import React from "react"

export interface WhatsappOptionSectionRef {
	getData: () => void
}

export default function WhatsappOptionSection({}: {
	ref: React.Ref<WhatsappOptionSectionRef>
}) {
	return (
		<div>
			<div>WhatsApp Option Section</div>
		</div>
	)
}
