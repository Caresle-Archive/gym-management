import React, { useImperativeHandle, useReducer } from "react"
import { SharingOptionData } from "../sharing-option-modal"
import { Input } from "@heroui/react"
import { useTranslations } from "next-intl"
import { langNamespace } from "@/constants/langNamespace"

export interface WhatsappOptionDataRef {
	phoneNumber: string
	apiKey: string
	accountSid: string
}

export default function WhatsappOptionSection({
	ref,
}: {
	ref: React.Ref<SharingOptionData<WhatsappOptionDataRef>>
}) {
	const tSharingOptions = useTranslations(langNamespace.settingsSharingOptions)

	const [state, dispatch] = useReducer(
		(state: WhatsappOptionDataRef, action: Partial<WhatsappOptionDataRef>) => ({
			...state,
			...action,
		}),
		{
			phoneNumber: "",
			apiKey: "",
			accountSid: "",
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
			<h3 className="font-semibold mb-1">WhatsApp Option Section</h3>

			<div className="flex flex-col gap-2">
				<Input
					label={tSharingOptions("phoneNumber")}
					value={state.phoneNumber ?? ""}
					onChange={e => dispatch({ phoneNumber: e.target.value })}
				/>
				<Input
					label={tSharingOptions("apiKey")}
					value={state.apiKey ?? ""}
					onChange={e => dispatch({ apiKey: e.target.value })}
				/>
				<Input
					label={tSharingOptions("accountSid")}
					value={state.accountSid ?? ""}
					onChange={e => dispatch({ accountSid: e.target.value })}
				/>
			</div>
		</div>
	)
}
