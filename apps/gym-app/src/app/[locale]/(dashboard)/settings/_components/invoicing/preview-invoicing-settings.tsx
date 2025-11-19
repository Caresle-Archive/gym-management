import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { Button } from "@heroui/react"
import { useTranslations } from "next-intl"
import { useSettingsTemplate } from "../../_hooks/use-settings-template"
import { useCallback, useMemo } from "react"
import { TemplateMetadata } from "@/domain/entities/template"

function GenerateHtmlPreview({
	companyName,
	companyAddress,
	primaryColor,
	secondaryColor,
}: TemplateMetadata) {
	const { planName, planPrice } = {
		planName: "Premium Membership",
		planPrice: "$49.99",
	}
	companyName = companyName || "Your Company Name"
	companyAddress = companyAddress || "1234 Main St, City, Country"

	const html = `
		<html>
			<style>
				:root {
					--primary-color: ${primaryColor || "#000000"};
					--secondary-color: ${secondaryColor || "#ffffff"};
					--text-neutral: oklch(55.1% 0.027 264.364);
				}

				* {
					font-family: Arial, sans-serif;
					box-sizing: border-box;
				}

				.header {
					color: var(--primary-color);
					border-bottom: 1px solid var(--primary-color);
					padding: .5rem;
				}

				.company-address {
					color: var(--text-neutral);
				}

				.subscription-title {
					color: var(--text-neutral);
					font-weight: bold;
				}
			</style>
			<body>
				<h1 class="header">${companyName}</h1>
				<p class="company-address">${companyAddress}</p>
				<div>
					<p>Client Name:</p>
					<p>Invoice Date:</p>
				</div>

				<p class="subscription-title">Subscription Details</p>
				<p>
					Plan Name: ${planName} <br />
					Price: ${planPrice} <br />
				</p>
			</body>
		</html>
	`
	const src = "data:text/html;charset=utf-8," + encodeURIComponent(html)
	return src
}

export default function PreviewInvoicingSettings() {
	const t = useTranslations(langNamespace.settings)
	const { templateItem } = useSettingsTemplate()

	const metadata = useMemo(
		() => templateItem?.metadata || ({} as TemplateMetadata),
		[templateItem],
	)
	const html = useCallback(() => GenerateHtmlPreview(metadata), [metadata])

	return (
		<div className="flex flex-col gap-2 overflow-y-auto">
			<div className="flex items-center justify-between">
				<h3 className="font-bold uppercase">{t("invoicing.preview")}</h3>
				<Button isIconOnly>
					<Icons.Misc.Refresh />
				</Button>
			</div>
			<iframe
				src={html()}
				title="Invoice Preview"
				style={{
					width: "100%",
					height: "600px",
					border: "1px solid #ccc",
					borderRadius: "8px",
					background: "#fff",
				}}
			/>
		</div>
	)
}
