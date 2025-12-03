"use client"

import Icons from "@/components/icons"
import { appAnimations } from "@/constants/animations"
import { Button, Tab, Tabs } from "@heroui/react"
import { motion } from "framer-motion"
import { useClientShowStore } from "../../_states/client-show.state"
import FilesForm from "./files-form"
import SubscriptionHistoryForm from "./subscription-history-form"

const FormHeader = () => {
	const { closeModal } = useClientShowStore.getState()

	return (
		<div className="flex items-center justify-between mb-2">
			<div className="flex items-center gap-2">
				<Button isIconOnly variant="light" onPress={() => closeModal()}>
					<Icons.Actions.Close className="size-5" />
				</Button>
				<h2 className="text-xl font-semibold dark:text-neutral-100">Details</h2>
			</div>
		</div>
	)
}

const tabs = [
	{
		key: "Subscriptions",
		title: (
			<div className="flex items-center gap-2">
				<Icons.Misc.Card />
				Subscriptions
			</div>
		),
		content: <SubscriptionHistoryForm />,
	},
	{
		key: "Files",
		title: (
			<div className="flex items-center gap-2">
				<Icons.Misc.Folder />
				Files
			</div>
		),
		content: <FilesForm />,
	},
]

export default function ClientDetailsForm() {
	return (
		<motion.div
			className="w-1/2 p-4 border-l border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 flex flex-col overflow-y-auto"
			initial={"hidden"}
			variants={appAnimations.general}
			animate={"visible"}
			exit={"exit"}
		>
			<FormHeader />
			<Tabs
				aria-label="Client details"
				className="flex flex-col overflow-x-hidden"
			>
				{tabs.map(tab => (
					<Tab
						key={tab.key}
						title={tab.title}
						className="flex-1 overflow-y-auto overflow-x-hidden"
					>
						{tab.content}
					</Tab>
				))}
			</Tabs>
		</motion.div>
	)
}
