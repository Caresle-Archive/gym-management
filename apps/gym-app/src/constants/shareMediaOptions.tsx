import Icons from "@/components/icons"

const emailOption = {
	type: "email",
	label: "Email",
	icon: <Icons.Actions.Send />,
} as const

const whatsappOption = {
	type: "whatsapp",
	label: "Whatsapp",
	icon: <Icons.Misc.Phone />,
} as const

const telegramOption = {
	type: "telegram",
	label: "Telegram",
	icon: <Icons.Actions.Send />,
} as const

export const shareMediaOptions = [
	emailOption,
	whatsappOption,
	telegramOption,
] as const

export const shareMediaOptionsMap = {
	email: emailOption,
	whatsapp: whatsappOption,
	telegram: telegramOption,
} as const
