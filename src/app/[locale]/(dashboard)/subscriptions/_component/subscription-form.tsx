import React from "react"
import { motion } from "framer-motion"
import { appAnimations } from "@/constants/animations"
import { Button, Input } from "@heroui/react"
import Icons from "@/components/icons"
import { useTranslations } from "next-intl"
import { langNamespace } from "@/constants/langNamespace"
import { useSubscriptionsStore } from "../_states/subscriptions.state"

const FormHeader = () => {
	const t = useTranslations()
	const tSubscription = useTranslations(langNamespace.subscriptions)
	const { update } = useSubscriptionsStore.getState()

	const onCloseForm = () => {
		update({ show: false })
	}

	const onSaveForm = () => {
		update({ show: false })
	}

	return (
		<div className="flex items-center justify-between mb-2">
			<div className="flex items-center gap-2">
				<Button isIconOnly variant="light" onPress={onCloseForm}>
					<Icons.Actions.Close className="size-5" />
				</Button>
				<h2 className="text-xl font-semibold">{tSubscription("formTitle")}</h2>
			</div>
			<Button color="primary" variant="solid" onPress={onSaveForm}>
				{t("save")}
			</Button>
		</div>
	)
}

const FormContent = () => {
	const t = useTranslations(langNamespace.subscriptions)

	return (
		<form className="flex flex-col gap-2">
			<Input label={t("form.client")} startContent={<Icons.Misc.Users />} />
			<Input label={t("form.plan")} startContent={<Icons.Misc.Users />} />
			<Input label={t("form.autoRenew")} startContent={<Icons.Misc.Users />} />
		</form>
	)
}

export default function SubscriptionForm() {
	return (
		<motion.div
			className="w-1/2 p-4 border-l border-slate-300 bg-white"
			variants={appAnimations.general}
			initial="hidden"
			animate="visible"
			exit="exit"
		>
			<FormHeader />
			<FormContent />
		</motion.div>
	)
}
