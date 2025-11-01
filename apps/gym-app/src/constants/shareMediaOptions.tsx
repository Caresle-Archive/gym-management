import Icons from "@/components/icons"

export const shareMediaOptions = [
	{
		type: "email",
		label: "Email",
		icon: <Icons.Actions.Send />,
	},
	{
		type: "whatsapp",
		label: "Whatsapp",
		icon: <Icons.Misc.Phone />,
	},
	{
		type: "telegram",
		label: "Telegram",
		icon: <Icons.Actions.Send />,
	},
] as const
