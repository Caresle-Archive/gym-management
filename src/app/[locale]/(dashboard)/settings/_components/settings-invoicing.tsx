import { langNamespace } from "@/constants/langNamespace"
import {
	Card,
	CardBody,
	CardHeader,
	Divider,
	Input,
	Textarea,
} from "@heroui/react"
import { useTranslations } from "next-intl"
import NewTemplateButton from "./invoicing/new-template-button"
import SharingOptions from "./invoicing/sharing-options"

const InvoicingActions = () => {
	return (
		<div>
			<NewTemplateButton />
		</div>
	)
}

export default function SettingsInvoicing() {
	const t = useTranslations(langNamespace.settings)

	return (
		<Card>
			<CardHeader className="flex flex-col items-start">
				<h3 className="font-semibold">{t("invoicing.title")}</h3>
				<p className="text-slate-500">{t("invoicing.description")}</p>
			</CardHeader>
			<CardBody>
				Invoicing settings
				<InvoicingActions />
				<div className="flex gap-2 p-2 flex-col">
					<div className="flex items-center gap-2">
						<Input placeholder="Company Name" label="Company Name" />
						<Input placeholder="Company Name" label="Select Template" />
					</div>
					<Textarea placeholder="Company Address" label="Company Address" />
				</div>
				<Divider />
				<h3>Sharing Options</h3>
				<SharingOptions />
				<Divider />
				<h3>Branding & Appearance</h3>
				<div className="grid grid-cols-2 gap-2 p-2">
					<div className="flex items-center gap-2">
						<Input type="color" className="w-40" />
						<Input placeholder="Primary Color" label="Primary Color" />
					</div>
					<div>
						<Input placeholder="Company Logo Url" label="Company Logo Url" />
					</div>
				</div>
				<Divider />
				<div>Preview</div>
			</CardBody>
		</Card>
	)
}
