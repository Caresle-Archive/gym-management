import {
	Button,
	Card,
	CardBody,
	CardFooter,
	CardHeader,
	Divider,
	Switch,
} from "@heroui/react"
import React from "react"

const OptionCard = () => {
	return (
		<div className="flex items-center gap-2 justify-between">
			<div>
				<h2 className="font-semibold text-xl">Email</h2>
				<p className="text-slate-500">
					Receive email notifications about important updates
				</p>
			</div>
			<Switch />
		</div>
	)
}

export default function SettingsNotifications() {
	return (
		<Card>
			<CardHeader className="flex flex-col items-start">
				<h3 className="font-semibold">Notifications</h3>
				<p className="text-slate-500">
					Choose how you want to be notified about updates and activities.
				</p>
			</CardHeader>
			<CardBody>
				<OptionCard />
				<Divider className="my-2" />
				<OptionCard />
				<Divider className="my-2" />
				<OptionCard />
				<Divider className="my-2" />
				<OptionCard />
			</CardBody>
			<CardFooter>
				<Button color="primary">Save Preferences</Button>
			</CardFooter>
		</Card>
	)
}
