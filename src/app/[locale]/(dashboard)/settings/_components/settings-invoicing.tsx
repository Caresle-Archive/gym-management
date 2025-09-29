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
import PreviewInvoicingSettings from "./invoicing/preview-invoicing-settings"
import { useState } from "react"
import ColorPicker from "./invoicing/color-picker"

const InvoicingActions = () => {
	return (
		<div className="flex items-center gap-2 px-2">
			<TemplateSelect />
			<NewTemplateButton />
		</div>
	)
}

const BrandingAppearanceOptions = () => {
	const tTemplate = useTranslations(langNamespace.settingsTemplate)
	const [primaryColor, setPrimaryColor] = useState("#000000")
	const [secondaryColor, setSecondaryColor] = useState("#ffffff")

	return (
		<div className="p-2 col-span-4 flex flex-col gap-2">
			<ColorPicker
				label={tTemplate("primaryColor")}
				onChange={setPrimaryColor}
				value={primaryColor}
			/>
			<ColorPicker
				label={tTemplate("secondaryColor")}
				onChange={setSecondaryColor}
				value={secondaryColor}
			/>
			<div>
				<Input
					placeholder={tTemplate("companyLogoUrl")}
					label={tTemplate("companyLogoUrl")}
				/>
			</div>
		</div>
	)
}

export default function SettingsInvoicing() {
	const t = useTranslations(langNamespace.settings)
	const tTemplate = useTranslations(langNamespace.settingsTemplate)

	return (
		<Card className="flex flex-col overflow-y-auto">
			{/* Modals */}
			<TemplateInvoicingModal />

			<CardHeader className="flex flex-col items-start">
				<h3 className="font-semibold">{t("invoicing.title")}</h3>
				<p className="text-slate-500">{t("invoicing.description")}</p>
			</CardHeader>
			<CardBody className="flex flex-col overflow-y-auto">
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
				<div className="grid grid-cols-12 gap-2">
					<BrandingAppearanceOptions />
					<div className="col-span-8">
						<PreviewInvoicingSettings />
					</div>
				</div>
			</CardBody>
		</Card>
	)
}
