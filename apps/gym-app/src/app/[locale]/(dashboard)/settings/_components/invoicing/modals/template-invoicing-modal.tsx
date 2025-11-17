"use client"
import Icons from "@/components/icons"
import {
	Button,
	Input,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
} from "@heroui/react"
import { useTranslations } from "next-intl"
import { useInvocingSettingsStore } from "../../../_states/invocing-settings.state"
import { langNamespace } from "@/constants/langNamespace"

export default function TemplateInvoicingModal() {
	const { update, show } = useInvocingSettingsStore(state => state)
	const t = useTranslations()
	const tTemplate = useTranslations(langNamespace.settingsTemplate)

	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			size="4xl"
		>
			<ModalContent>
				<ModalHeader className="flex items-center gap-2">
					<Icons.Misc.Users />
					{tTemplate("title")}
				</ModalHeader>
				<ModalBody>
					<Input placeholder="Template Name" label="Template Name" />
				</ModalBody>
				<ModalFooter>
					<Button variant="ghost" onPress={() => update({ show: false })}>
						{t("cancel")}
					</Button>
					<Button color="primary" onPress={() => {}}>
						{t("save")}
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	)
}
