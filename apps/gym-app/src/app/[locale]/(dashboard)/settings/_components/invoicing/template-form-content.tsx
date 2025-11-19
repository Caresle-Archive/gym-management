import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"
import { useState } from "react"
import ColorPicker from "./color-picker"
import { Divider, Input, Textarea } from "@heroui/react"
import { useSettingsTemplate } from "../../_hooks/use-settings-template"
import SharingOptions from "./sharing-options"
import PreviewInvoicingSettings from "./preview-invoicing-settings"

const BrandingAppearanceOptions = () => {
	const tTemplate = useTranslations(langNamespace.settingsTemplate)
	const { templateItem, changeTemplateProperty } = useSettingsTemplate()

	return (
		<div className="p-2 col-span-4 flex flex-col gap-2">
			<ColorPicker
				label={tTemplate("primaryColor")}
				onChange={color => changeTemplateProperty("primaryColor", color)}
				value={templateItem?.metadata?.primaryColor ?? "#000000"}
			/>
			<ColorPicker
				label={tTemplate("secondaryColor")}
				onChange={color => changeTemplateProperty("secondaryColor", color)}
				value={templateItem?.metadata?.secondaryColor ?? "#ffffff"}
			/>
			<div>
				<Input
					placeholder={tTemplate("companyLogoUrl")}
					label={tTemplate("companyLogoUrl")}
					value={templateItem?.metadata?.logoUrl ?? ""}
					onChange={e =>
						changeTemplateProperty("logoUrl", e.target.value ?? "")
					}
				/>
			</div>
		</div>
	)
}

const CompanyInformation = () => {
	const tTemplate = useTranslations(langNamespace.settingsTemplate)
	const { templateItem, changeTemplateProperty } = useSettingsTemplate()

	return (
		<div className="flex gap-2 p-2 flex-col">
			<Input
				placeholder={tTemplate("companyName")}
				label={tTemplate("companyName")}
				value={templateItem?.metadata?.companyName ?? ""}
				onChange={e =>
					changeTemplateProperty("companyName", e.target.value ?? "")
				}
			/>
			<Textarea
				placeholder={tTemplate("companyAddress")}
				label={tTemplate("companyAddress")}
				value={templateItem?.metadata?.companyAddress ?? ""}
				onChange={e =>
					changeTemplateProperty("companyAddress", e.target.value ?? "")
				}
			/>
		</div>
	)
}

export default function TemplateFormContent() {
	const t = useTranslations(langNamespace.settings)

	return (
		<>
			<CompanyInformation />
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
		</>
	)
}
