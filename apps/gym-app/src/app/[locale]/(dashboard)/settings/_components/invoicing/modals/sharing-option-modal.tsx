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
import { langNamespace } from "@/constants/langNamespace"
import { useSharingMediaStore } from "../../../_states/sharing-media.state"

export default function SharingOptionModal() {
	const { update, show } = useSharingMediaStore(state => state)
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
				<ModalBody>DYNAMIC FORM</ModalBody>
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
