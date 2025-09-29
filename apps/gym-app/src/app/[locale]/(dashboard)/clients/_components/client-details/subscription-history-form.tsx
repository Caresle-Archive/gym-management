import Icons from "@/components/icons"
import {
	Button,
	Dropdown,
	DropdownItem,
	DropdownMenu,
	DropdownTrigger,
} from "@heroui/react"
import React from "react"

const SubscriptionItem = () => {
	return (
		<div className="border border-slate-200 rounded-lg p-2">
			<div className="flex items-center justify-between border-b border-b-slate-200 pb-1">
				<div className="flex items-center gap-2">
					<Button isIconOnly color="success" variant="flat">
						<Icons.Misc.File />
					</Button>
					<h2 className="font-semibold text-success-500">Subscription</h2>
				</div>
				<Dropdown>
					<DropdownTrigger>
						<Button isIconOnly variant="light">
							<Icons.Misc.Menu />
						</Button>
					</DropdownTrigger>
					<DropdownMenu aria-label="Subscription history menu">
						<DropdownItem
							key={"see-details"}
							startContent={<Icons.Actions.Show />}
						>
							See details
						</DropdownItem>
					</DropdownMenu>
				</Dropdown>
			</div>

			<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed</p>
		</div>
	)
}

export default function SubscriptionHistoryForm() {
	return (
		<div className="flex flex-1 overflow-y-auto flex-col h-full gap-2">
			<div>Subscription</div>
			{Array.from({ length: 5 }).map((_, i) => (
				<SubscriptionItem key={i} />
			))}
		</div>
	)
}
