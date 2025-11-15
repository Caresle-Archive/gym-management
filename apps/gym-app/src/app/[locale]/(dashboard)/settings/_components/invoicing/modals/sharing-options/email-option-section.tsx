import { langNamespace } from "@/constants/langNamespace"
import { Input } from "@heroui/react"
import { useTranslations } from "next-intl"
import { useImperativeHandle } from "react"

export interface EmailOptionSectionRef {
	getData: () => void
}

export default function EmailOptionSection({
	ref,
}: {
	ref: React.Ref<EmailOptionSectionRef>
}) {
	const tSharingOptions = useTranslations(langNamespace.settingsSharingOptions)
	const t = useTranslations(langNamespace.login)

	useImperativeHandle(
		ref,
		() => ({
			getData: () => {
				console.log("getting data from EmailOptionSection")
			},
		}),
		[],
	)

	return (
		<div>
			<h3 className="font-semibold mb-1">Email Option Section</h3>
			<div className="flex flex-col gap-2">
				<Input label={tSharingOptions("senderEmail")} type="email" />
				<Input label={t("password")} type="password" />
				<div className="flex items-center gap-2">
					<Input label={tSharingOptions("smtpServer")} />
					<Input label={tSharingOptions("smtpPort")} placeholder="8080" />
				</div>
			</div>
		</div>
	)
}
