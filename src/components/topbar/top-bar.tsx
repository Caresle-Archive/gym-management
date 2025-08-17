"use client"

import { Button } from "@heroui/react"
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
				<Button isIconOnly variant="light">
					<Icons.Misc.Users />
				</Button>
			</div>
		</div>
	)
}
