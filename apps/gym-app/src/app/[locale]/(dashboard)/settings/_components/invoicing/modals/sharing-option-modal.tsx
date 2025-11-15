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
import EmailOptionSection, {
	EmailOptionSectionRef,
} from "./sharing-options/email-option-section"
import { shareMediaOptionsMap } from "@/constants/shareMediaOptions"
import WhatsappOptionSection from "./sharing-options/whatsapp-option-section"
import TelegramOptionSection from "./sharing-options/telegram-option-section"
import { useRef } from "react"

const RenderOptionSection = ({
	optionType,
	emailRef,
}: {
	optionType: string
	emailRef: React.Ref<EmailOptionSectionRef>
}) => {
	switch (optionType) {
		case shareMediaOptionsMap.email.type:
			return <EmailOptionSection ref={emailRef} />
		case shareMediaOptionsMap.whatsapp.type:
			return <WhatsappOptionSection />
		case shareMediaOptionsMap.telegram.type:
			return <TelegramOptionSection />
		default:
			return <div>Option not supported yet</div>
	}
}

export default function SharingOptionModal() {
	const { update, show, item, closeModal } = useSharingMediaStore(
		state => state,
	)
	const t = useTranslations()
	const tSharingOptions = useTranslations(langNamespace.settingsSharingOptions)

	const optionType = item?.name?.toLowerCase()

	const refEmailSection = useRef<EmailOptionSectionRef>(null)

	const onSave = () => {
		console.log("save preferences")
		console.log(optionType)

		refEmailSection.current?.getData()
	}

	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			size="4xl"
		>
			<ModalContent>
				<ModalHeader className="flex items-center gap-2">
					<Icons.Misc.Users />
					{tSharingOptions("title")}
				</ModalHeader>
				<ModalBody>
					<RenderOptionSection
						optionType={optionType || ""}
						emailRef={refEmailSection}
					/>
				</ModalBody>
				<ModalFooter>
					<Button variant="ghost" onPress={closeModal}>
						{t("cancel")}
					</Button>
					<Button color="primary" onPress={onSave}>
						{t("save")}
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	)
}
