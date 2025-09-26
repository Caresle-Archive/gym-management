import Icons from "@/components/icons"
import { Button, ButtonGroup } from "@heroui/react"
import React from "react"

export default function SharingOptions() {
	return (
		<div className="p-2 flex items-center gap-4">
			<ButtonGroup variant="flat">
				<Button startContent={<Icons.Misc.Box />}>Whatsapp</Button>
				<Button startContent={<Icons.Actions.Settings />} isIconOnly></Button>
				<Button
					startContent={<Icons.Actions.DropdownOpen />}
					isIconOnly
				></Button>
			</ButtonGroup>
			<ButtonGroup variant="flat">
				<Button startContent={<Icons.Misc.Box />}>Email</Button>
				<Button startContent={<Icons.Actions.Settings />} isIconOnly></Button>
				<Button
					startContent={<Icons.Actions.DropdownOpen />}
					isIconOnly
				></Button>
			</ButtonGroup>
			<ButtonGroup variant="flat">
				<Button startContent={<Icons.Misc.Box />}>Telegram</Button>
				<Button startContent={<Icons.Actions.Settings />} isIconOnly></Button>
				<Button
					startContent={<Icons.Actions.DropdownOpen />}
					isIconOnly
				></Button>
			</ButtonGroup>
		</div>
	)
}
