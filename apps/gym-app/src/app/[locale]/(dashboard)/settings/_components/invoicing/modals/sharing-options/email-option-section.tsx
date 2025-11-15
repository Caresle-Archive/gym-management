import { langNamespace } from "@/constants/langNamespace"
import { Input } from "@heroui/react"
import { useTranslations } from "next-intl"
import { useImperativeHandle, useReducer } from "react"
import { SharingOptionData } from "../sharing-option-modal"

export interface EmailOptionDataRef {
	senderEmail: string
	password: string
	smtpServer: string
	smtpPort: string
}

export default function EmailOptionSection({
	ref,
}: {
	ref: React.Ref<SharingOptionData<EmailOptionDataRef>>
}) {
	const tSharingOptions = useTranslations(langNamespace.settingsSharingOptions)
	const t = useTranslations(langNamespace.login)
	const [state, dispatch] = useReducer(
		(state: EmailOptionDataRef, action: Partial<EmailOptionDataRef>) => ({
			...state,
			...action,
		}),
		{
			senderEmail: "",
			password: "",
			smtpServer: "",
			smtpPort: "",
		},
	)

	useImperativeHandle(
		ref,
		() => ({
			getData: () => state,
			validate: () => true,
		}),
		[state],
	)

	return (
		<div>
			<h3 className="font-semibold mb-1">Email Option Section</h3>
			<div className="flex flex-col gap-2">
				<Input
					label={tSharingOptions("senderEmail")}
					type="email"
					value={state.senderEmail ?? ""}
					onChange={e => dispatch({ senderEmail: e.target.value })}
				/>
				<Input
					label={t("password")}
					type="password"
					value={state.password ?? ""}
					onChange={e => dispatch({ password: e.target.value })}
				/>
				<div className="flex items-center gap-2">
					<Input
						label={tSharingOptions("smtpServer")}
						value={state.smtpServer ?? ""}
						onChange={e => dispatch({ smtpServer: e.target.value })}
					/>
					<Input
						label={tSharingOptions("smtpPort")}
						placeholder="8080"
						value={state.smtpPort ?? ""}
						onChange={e => dispatch({ smtpPort: e.target.value })}
					/>
				</div>
			</div>
		</div>
	)
}
