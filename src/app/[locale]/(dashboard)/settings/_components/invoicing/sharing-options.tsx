import Icons from "@/components/icons"
import {
	Button,
	ButtonGroup,
	Dropdown,
	DropdownItem,
	DropdownMenu,
	DropdownTrigger,
} from "@heroui/react"
import React from "react"

const SharingOption = ({
	name,
	icon,
}: {
	name: string
	icon: React.ReactNode
}) => {
	return (
		<ButtonGroup variant="flat">
			<Button startContent={icon}>{name}</Button>
			<Button startContent={<Icons.Actions.Settings />} isIconOnly></Button>
			<Dropdown>
				<DropdownTrigger>
					<Button
						startContent={<Icons.Actions.DropdownOpen />}
						isIconOnly
					></Button>
				</DropdownTrigger>
				<DropdownMenu>
					<DropdownItem key={"enabled"}>Enabled</DropdownItem>
				</DropdownMenu>
			</Dropdown>
		</ButtonGroup>
	)
}

export default function SharingOptions() {
	return (
		<div className="p-2 flex items-center gap-4">
			<SharingOption name="Email" icon={<Icons.Actions.Send />} />
			<SharingOption name="Whatsapp" icon={<Icons.Misc.Phone />} />
			<SharingOption name="Telegram" icon={<Icons.Actions.Send />} />
		</div>
	)
}
