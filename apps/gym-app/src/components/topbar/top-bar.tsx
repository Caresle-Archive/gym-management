"use client"

import {
	Button,
	Dropdown,
	DropdownItem,
	DropdownMenu,
	DropdownTrigger,
} from "@heroui/react"
import React from "react"
import Icons from "@/components/icons"

export default function TopBar() {
	return (
		<div className="p-2 border-b border-b-slate-300 flex items-center justify-between">
			<h2 className="text-xl font-bold">Gym Management System</h2>
			<div className="flex gap-2">
				<Button isIconOnly variant="light">
					<Icons.Actions.Notification />
				</Button>
				<Dropdown>
					<DropdownTrigger>
						<Button isIconOnly variant="light">
							<Icons.Misc.User />
						</Button>
					</DropdownTrigger>
					<DropdownMenu aria-label="user menu">
						<DropdownItem
							key={"profile"}
							variant="flat"
							startContent={<Icons.Misc.User />}
						>
							Profile
						</DropdownItem>
						<DropdownItem
							key={"logout"}
							color="danger"
							variant="flat"
							className="text-danger"
							startContent={<Icons.Misc.Logout />}
						>
							Logout
						</DropdownItem>
					</DropdownMenu>
				</Dropdown>
			</div>
		</div>
	)
}
