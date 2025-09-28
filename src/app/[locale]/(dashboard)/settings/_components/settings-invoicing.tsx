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
import TemplateInvoicingModal from "./invoicing/modals/template-invoicing-modal"
import TemplateSelect from "./invoicing/template-select"

const InvoicingActions = () => {
	return (
		<div className="flex items-center gap-2 px-2">
			<TemplateSelect />
			<NewTemplateButton />
		</div>
	)
}

export default function SettingsInvoicing() {
	const t = useTranslations(langNamespace.settings)
	const tTemplate = useTranslations(langNamespace.settingsTemplate)

	return (
		<Card>
			{/* Modals */}
			<TemplateInvoicingModal />

			<CardHeader className="flex flex-col items-start">
				<h3 className="font-semibold">{t("invoicing.title")}</h3>
				<p className="text-slate-500">{t("invoicing.description")}</p>
			</CardHeader>
			<CardBody>
				<InvoicingActions />
				<div className="flex gap-2 p-2 flex-col">
					<Input
						placeholder={tTemplate("companyName")}
						label={tTemplate("companyName")}
					/>
					<Textarea
						placeholder={tTemplate("companyAddress")}
						label={tTemplate("companyAddress")}
					/>
				</div>
				<Divider />
				<h3>{t("invoicing.sharingOptions")}</h3>
				<SharingOptions />
				<Divider />
				<h3>{t("invoicing.brandingAppearance")}</h3>
				<div className="grid grid-cols-3 gap-2 p-2">
					<div className="flex items-center gap-2">
						<Input type="color" className="w-40" />
						<Input
							placeholder={tTemplate("primaryColor")}
							label={tTemplate("primaryColor")}
						/>
					</div>
					<div className="flex items-center gap-2">
						<Input type="color" className="w-40" />
						<Input
							placeholder={tTemplate("secondaryColor")}
							label={tTemplate("secondaryColor")}
						/>
					</div>
					<div>
						<Input
							placeholder={tTemplate("companyLogoUrl")}
							label={tTemplate("companyLogoUrl")}
						/>
					</div>
				</div>
				<Divider />
				<div>{t("invoicing.preview")}</div>
			</CardBody>
		</Card>
	)
}
