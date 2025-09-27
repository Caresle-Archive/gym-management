"use client"
import Icons from "@/components/icons"
import {
	Button,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
} from "@heroui/react"
import { useTranslations } from "next-intl"
import { useInvocingSettingsStore } from "../../../_states/invocing-settings.state"

export default function TemplateInvoicingModal() {
	const { update, show } = useInvocingSettingsStore(state => state)
	const t = useTranslations()

	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			size="4xl"
		>
			<ModalContent>
				<ModalHeader className="flex items-center gap-2">
					<Icons.Misc.Users />
				</ModalHeader>
				<ModalBody></ModalBody>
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
