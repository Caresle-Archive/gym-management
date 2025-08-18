"use client"
import Icons from "@/components/icons"
import {
	Button,
	Card,
	CardBody,
	CardFooter,
	CardHeader,
	Input,
} from "@heroui/react"
import React from "react"

export default function SettingsPreferences() {
	return (
		<Card>
			<CardHeader className="flex flex-col items-start">
				<h3 className="font-semibold">System Preferences</h3>
				<p className="text-slate-500">
					Configure your system settings and regional preferences.
				</p>
			</CardHeader>
			<CardBody>
				<div className="grid grid-cols-2 gap-2">
					<Input label="Timezone" startContent={<Icons.Misc.Archive />} />
					<Input label="Currency" startContent={<Icons.Misc.Archive />} />
					<Input label="Language" startContent={<Icons.Misc.Archive />} />
				</div>
			</CardBody>
			<CardFooter>
				<Button color="primary">Save Preferences</Button>
			</CardFooter>
		</Card>
	)
}
