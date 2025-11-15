import { useImperativeHandle, useReducer } from "react"
import { SharingOptionData } from "../sharing-option-modal"
import { Input } from "@heroui/react"
import { langNamespace } from "@/constants/langNamespace"
import { useTranslations } from "next-intl"

export interface TelegramOptionDataRef {
	botToken: string
}

export default function TelegramOptionSection({
	ref,
}: {
	ref: React.Ref<SharingOptionData<TelegramOptionDataRef>>
}) {
	const tSharingOptions = useTranslations(langNamespace.settingsSharingOptions)

	const [state, dispatch] = useReducer(
		(state: TelegramOptionDataRef, action: Partial<TelegramOptionDataRef>) => ({
			...state,
			...action,
		}),
		{
			botToken: "",
		},
	)

	useImperativeHandle(
		ref,
		() => ({
			getData: () => {
				return {
					botToken: "",
				}
			},
			validate: () => true,
		}),
		[],
	)

	return (
		<div>
			<div className="font-semibold mb-1">Telegram Option Section</div>

			<Input
				label={tSharingOptions("telegramBotToken")}
				value={state.botToken}
				onChange={e => dispatch({ botToken: e.target.value })}
			/>
		</div>
	)
}
