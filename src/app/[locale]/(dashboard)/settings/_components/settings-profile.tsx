"use client"
import Icons from "@/components/icons"
import {
	Avatar,
	Button,
	Card,
	CardBody,
	CardFooter,
	CardHeader,
	Divider,
	Input,
} from "@heroui/react"
import React from "react"

export default function SettingsProfile() {
	return (
		<Card>
			<CardHeader className="flex flex-col items-start">
				<h3 className="font-semibold">Profile</h3>
				<p className="text-slate-500">
					Update your personal information and profile details.
				</p>
			</CardHeader>
			<CardBody>
				<div className="flex items-center gap-2">
					<Avatar showFallback size="lg" />
					<div>
						<Button variant="bordered">Change photo</Button>
						<p className="text-slate-500 text-sm">JPG, GIF or PNG. 1MB max.</p>
					</div>
				</div>
				<Divider className="my-4" />
				<div className="grid grid-cols-2 gap-2">
					<Input label={"Name"} startContent={<Icons.Misc.Dollar />} />
					<Input label={"Email"} startContent={<Icons.Misc.Dollar />} />
					<Input label={"Phone"} startContent={<Icons.Misc.Dollar />} />
				</div>
			</CardBody>
			<CardFooter>
				<Button color="primary">Save</Button>
			</CardFooter>
		</Card>
	)
}
