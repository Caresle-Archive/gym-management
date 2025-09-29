"use client"

import Icons from "@/components/icons"
import {
	Button,
	Dropdown,
	DropdownItem,
	DropdownMenu,
	DropdownTrigger,
} from "@heroui/react"

export default function FileItem() {
	return (
		<div className="border border-slate-200 rounded-lg p-2">
			<div className="flex items-center justify-between border-b border-b-slate-200 pb-1">
				<div className="flex items-center gap-2">
					<Button isIconOnly color="secondary" variant="flat">
						<Icons.Misc.File />
					</Button>
					<h2 className="font-semibold text-secondary-500">File Name</h2>
				</div>
				<Dropdown>
					<DropdownTrigger>
						<Button isIconOnly variant="light">
							<Icons.Misc.Menu />
						</Button>
					</DropdownTrigger>
					<DropdownMenu aria-label="File menu">
						<DropdownItem
							key={"delete"}
							color="danger"
							variant="flat"
							startContent={<Icons.Actions.Delete />}
						>
							Delete
						</DropdownItem>
					</DropdownMenu>
				</Dropdown>
			</div>

			<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed</p>
		</div>
	)
}
