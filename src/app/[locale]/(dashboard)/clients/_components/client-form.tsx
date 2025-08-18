"use client"

import Icons from "@/components/icons"
import { langNamespace } from "@/constants/langNamespace"
import { useClientStore } from "@/states/client.state"
import { Button, Input } from "@heroui/react"
import { useTranslations } from "next-intl"
import React from "react"
import { motion } from "framer-motion"

const formVariants = {
	hidden: {
		x: "100%",
		opacity: 0,
	},
	exit: {
		x: "100%",
		opacity: 0,
		transition: {
			type: "tween",
			duration: 0.4,
			ease: "easeOut",
		},
	},
	visible: {
		x: 0,
		opacity: 1,
		transition: {
			type: "tween",
			duration: 0.4,
			ease: "easeIn",
		},
	},
} as const

const FormHeader = () => {
	const t = useTranslations()
	const tClients = useTranslations(langNamespace.clients)
	const { update } = useClientStore.getState()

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
				<h2 className="text-xl font-semibold">{tClients("formTitle")}</h2>
			</div>
			<Button color="primary" variant="solid" onPress={onSaveForm}>
				{t("save")}
			</Button>
		</div>
	)
}

const FormContent = () => {
	const t = useTranslations(langNamespace.clients)

	return (
		<form className="flex flex-col gap-2">
			<Input label={t("form.name")} startContent={<Icons.Misc.Users />} />
			<h4>{t("contactInformation")}</h4>
			<Input label={t("form.email")} startContent={<Icons.Misc.Inbox />} />
			<Input label={t("form.phone")} startContent={<Icons.Misc.Phone />} />
			<h4>{t("membershipInformation")}</h4>
			<Input label={t("form.membership")} startContent={<Icons.Misc.Card />} />
			<Input
				label={t("form.status")}
				startContent={<Icons.Misc.HelpCircle />}
			/>
			<Input
				label={t("form.joinDate")}
				startContent={<Icons.Misc.ClipboardPen />}
			/>
		</form>
	)
}

export default function ClientForm() {
	return (
		<motion.div
			className="w-1/2 p-4 border-l border-slate-300 bg-white"
			initial={"hidden"}
			variants={formVariants}
			animate={"visible"}
			exit={"exit"}
		>
			<FormHeader />
			<FormContent />
		</motion.div>
	)
}
