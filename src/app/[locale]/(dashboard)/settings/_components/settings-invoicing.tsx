import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import {
	Button,
	ButtonGroup,
	Card,
	CardBody,
	CardHeader,
	Divider,
	Input,
	Switch,
	Textarea,
} from "@heroui/react"
import { useTranslations } from "next-intl"
import React from "react"

export default function SettingsInvoicing() {
	const t = useTranslations(langNamespace.settings)

	return (
		<Card>
			<CardHeader className="flex flex-col items-start">
				<h3 className="font-semibold">{t("invoicing.title")}</h3>
				<p className="text-slate-500">{t("invoicing.description")}</p>
			</CardHeader>
			<CardBody>
				Invoicing settings
				<div>
					<Button
						color="primary"
						startContent={<Icons.Actions.Add />}
						variant="flat"
					>
						New Template
					</Button>
				</div>
				<div className="flex gap-2 p-2 flex-col">
					<div className="flex items-center gap-2">
						<Input placeholder="Company Name" label="Company Name" />
						<Input placeholder="Company Name" label="Select Template" />
					</div>
					<Textarea placeholder="Company Address" label="Company Address" />
				</div>
				<Divider />
				<h3>Sharing Options</h3>
				<div className="p-2 flex items-center gap-4">
					<ButtonGroup variant="flat">
						<Button startContent={<Icons.Misc.Box />}>Whatsapp</Button>
						<Button
							startContent={<Icons.Actions.Settings />}
							isIconOnly
						></Button>
						<Button
							startContent={<Icons.Actions.DropdownOpen />}
							isIconOnly
						></Button>
					</ButtonGroup>
					<ButtonGroup variant="flat">
						<Button startContent={<Icons.Misc.Box />}>Email</Button>
						<Button
							startContent={<Icons.Actions.Settings />}
							isIconOnly
						></Button>
						<Button
							startContent={<Icons.Actions.DropdownOpen />}
							isIconOnly
						></Button>
					</ButtonGroup>
					<ButtonGroup variant="flat">
						<Button startContent={<Icons.Misc.Box />}>Telegram</Button>
						<Button
							startContent={<Icons.Actions.Settings />}
							isIconOnly
						></Button>
						<Button
							startContent={<Icons.Actions.DropdownOpen />}
							isIconOnly
						></Button>
					</ButtonGroup>
				</div>
				<Divider />
				<h3>Branding & Appearance</h3>
				<div className="grid grid-cols-2 gap-2 p-2">
					<div className="flex items-center gap-2">
						<Input type="color" className="w-40" />
						<Input placeholder="Primary Color" label="Primary Color" />
					</div>
					<div>
						<Input placeholder="Company Logo Url" label="Company Logo Url" />
					</div>
				</div>
				<Divider />
				<div>Preview</div>
			</CardBody>
		</Card>
	)
}
