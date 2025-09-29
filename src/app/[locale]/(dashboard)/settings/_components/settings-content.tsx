"use client"
import { Tab, Tabs } from "@heroui/react"
import React from "react"
import SettingsProfile from "./settings-profile"
import Icons from "@/components/icons"
import SettingsNotifications from "./settings-notifications"
import SettingsPreferences from "./settings-preferences"
import SettingsSecurity from "./settings-security"
import SettingsInvoicing from "./settings-invoicing"

const tabs = [
	{
		key: "Profile",
		title: (
			<div className="flex items-center gap-2">
				<Icons.Misc.User />
				Profile
			</div>
		),
		content: <SettingsProfile />,
	},
	{
		key: "Notifications",
		title: (
			<div className="flex items-center gap-2">
				<Icons.Actions.Notification />
				Notifications
			</div>
		),
		content: <SettingsNotifications />,
	},
	{
		key: "Preferences",
		title: (
			<div className="flex items-center gap-2">
				<Icons.Misc.Preferences />
				Preferences
			</div>
		),
		content: <SettingsPreferences />,
	},
	{
		key: "Security",
		title: (
			<div className="flex items-center gap-2">
				<Icons.Misc.Security />
				Security
			</div>
		),
		content: <SettingsSecurity />,
	},
	{
		key: "Invoicing",
		title: (
			<div className="flex items-center gap-2">
				<Icons.Misc.File />
				Invoicing
			</div>
		),
		content: <SettingsInvoicing />,
	},
]

export default function SettingsContent() {
	return (
		<div className="flex-1 flex flex-col overflow-y-auto">
			<Tabs aria-label="Settings">
				{tabs.map(tab => (
					// <Tab key={tab.key} title={tab.title} className="flex-1 flex flex-col">
					<Tab key={tab.key} title={tab.title}>
						{tab.content}
					</Tab>
				))}
			</Tabs>
		</div>
	)
}
