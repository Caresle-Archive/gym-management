import { langNamespace } from "@/constants/langNamespace"
import { Card, CardBody, CardHeader } from "@heroui/react"
import { useTranslations } from "next-intl"
import NewTemplateButton from "./invoicing/new-template-button"
import TemplateInvoicingModal from "./invoicing/modals/template-invoicing-modal"
import TemplateSelect from "./invoicing/template-select"
import {
	SettingsTemplateProvider,
	useSettingsTemplate,
} from "../_hooks/use-settings-template"
import Icons from "@/components/icons"
import TemplateFormContent from "./invoicing/template-form-content"

const InvoicingActions = () => {
	return (
		<div className="flex items-center gap-2 px-2">
			<TemplateSelect />
			<NewTemplateButton />
		</div>
	)
}

const Content = () => {
	const t = useTranslations(langNamespace.settings)
	const { templates, selectedTemplateId } = useSettingsTemplate()

	const isTemplateEmpty = templates.length === 0
	const isValidTemplateSelected = selectedTemplateId.trim().length > 0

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
				{isTemplateEmpty && (
					<div className="flex items-center justify-center gap-2 text-neutral-500 bg-neutral-100 rounded-lg min-h-[200px] mt-2 flex-col font-semibold">
						<Icons.Misc.HelpCircle className="size-20" />
						<p>Please create a template to continue</p>
					</div>
				)}
				{!isTemplateEmpty && isValidTemplateSelected && <TemplateFormContent />}
				{!isTemplateEmpty && !isValidTemplateSelected && (
					<div className="flex items-center justify-center gap-2 text-warning bg-warning-100 rounded-lg min-h-[200px] mt-2 flex-col font-semibold">
						<Icons.Misc.Warning className="size-20" />
						<p>Please select a template to continue</p>
					</div>
				)}
			</CardBody>
		</Card>
	)
}

export default function SettingsInvoicing() {
	return (
		<SettingsTemplateProvider>
			<Content />
		</SettingsTemplateProvider>
	)
}
