import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"
import React from "react"

const htmlString = `
  <html>
    <body>
      <h1>Invoice Preview</h1>
      <p>Template ID: static-template</p>
      <p>Client ID: static-client</p>
      <!-- Render your invoice HTML here -->
    </body>
  </html>
`

const src = "data:text/html;charset=utf-8," + encodeURIComponent(htmlString)

export default function PreviewInvoicingSettings() {
	const t = useTranslations(langNamespace.settings)
	return (
		<div className="flex flex-col gap-2 overflow-y-auto">
			<div>{t("invoicing.preview")}</div>
			<iframe
				src={src}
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
